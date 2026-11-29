import React, { useEffect, useRef, useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Button, colors, Empty, s, Screen } from '../components/ui';
import { SeatMap } from '../components/SeatMap';
import { AdaptiveGrid } from '../components/AdaptiveGrid';
import { BookingCard } from '../components/BookingCard';
import { events, scheduleEnd } from '../data/events';
import { newId, useAppState } from '../state/AppState';
import { TabParams } from '../navigation/types';
import { dateKey, dateLabel, startsAt, useNow } from '../utils/date';
export function BookingScreen() {
  const route = useRoute<RouteProp<TabParams, 'Booking'>>();
  const now = useNow();
  const dateStrip = useRef<ScrollView>(null);
  const { state, update } = useAppState();
  const [selectedDate, setDate] = useState(dateKey(new Date()));
  const [seats, setSeats] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    const event = events.find(e => e.id === route.params?.eventId);
    if (event) {
      setDate(event.date);
      setSeats([]);
    }
  }, [route.params?.eventId, route.params?.selectionId]);
  const event = events.find(e => e.date === selectedDate);
  const bookings = state.bookings.filter(b => b.eventId === event?.id);
  const occupied = bookings.flatMap(b => b.seats);
  const closed = !!event && startsAt(event) <= now;
  const start = new Date(`${events[0].date}T12:00:00`);
  const dates = Array.from(
    {
      length:
        Math.round(
          (new Date(`${scheduleEnd}T12:00:00`).getTime() - start.getTime()) /
            86400000,
        ) + 1,
    },
    (_, i) => {
      const d = new Date(start);
      d.setDate(d.getDate() + i);
      return d;
    },
  );
  const scrollToDate = () => {
    const index = dates.findIndex(date => dateKey(date) === selectedDate);
    dateStrip.current?.scrollTo({
      x: Math.max(0, index - 1) * 76,
      animated: true,
    });
  };
  useEffect(() => {
    const index = Math.round(
      (new Date(`${selectedDate}T12:00:00`).getTime() -
        new Date(`${events[0].date}T12:00:00`).getTime()) /
        86400000,
    );
    dateStrip.current?.scrollTo({
      x: Math.max(0, index - 1) * 76,
      animated: true,
    });
  }, [selectedDate]);
  const confirm = async () => {
    if (!event || !seats.length || saving) return;
    setSaving(true);
    const ok = await update(v => {
      if (
        startsAt(event) <= Date.now() ||
        v.bookings.some(
          b =>
            b.eventId === event.id &&
            b.seats.some(seat => seats.includes(seat)),
        )
      )
        throw new Error('Unavailable');
      return {
        ...v,
        bookings: [
          ...v.bookings,
          { id: newId(), eventId: event.id, seats: [...seats].sort() },
        ],
      };
    });
    setSaving(false);
    if (ok) {
      setSeats([]);
      Alert.alert(
        'Reservation confirmed',
        `${event.name}\nSeats: ${seats.join(', ')}`,
      );
    }
  };
  return (
    <Screen>
      <Text style={s.title}>Booking</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8 }}
      >
        {[...new Set(events.map(item => item.date.slice(0, 7)))].map(month => (
          <Pressable
            key={month}
            disabled={saving}
            accessibilityRole="button"
            accessibilityState={{ selected: selectedDate.startsWith(month) }}
            onPress={() => {
              setDate(events.find(item => item.date.startsWith(month))!.date);
              setSeats([]);
            }}
            style={[
              s.card,
              {
                backgroundColor: selectedDate.startsWith(month)
                  ? colors.primary
                  : colors.panel,
              },
            ]}
          >
            <Text style={s.text}>
              {new Date(`${month}-01T12:00:00`).toLocaleDateString('en-US', {
                month: 'short',
                year: 'numeric',
              })}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
      <ScrollView
        ref={dateStrip}
        onContentSizeChange={scrollToDate}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8 }}
      >
        {dates.map(date => {
          const key = dateKey(date);
          const active = key === selectedDate;
          const hasEvent = events.some(e => e.date === key);
          return (
            <Pressable
              key={key}
              disabled={saving}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              onPress={() => {
                setDate(key);
                setSeats([]);
              }}
              style={[
                s.card,
                {
                  width: 68,
                  padding: 8,
                  alignItems: 'center',
                  backgroundColor: active ? colors.primary : colors.panel,
                },
              ]}
            >
              <Text style={[s.muted, active && { color: 'white' }]}>
                {date.toLocaleDateString('en-US', { weekday: 'short' })}
              </Text>
              <Text style={s.subtitle}>{date.getDate()}</Text>
              <Text
                style={[
                  s.muted,
                  { fontSize: 10 },
                  active && { color: 'white' },
                ]}
              >
                {date.toLocaleDateString('en-US', { month: 'short' })}
                {hasEvent ? '' : ' · —'}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
      {!event ? (
        <Empty
          title={`No event on ${dateLabel(selectedDate)}`}
          body="Seat booking is unavailable for this date. Choose a date with an event."
        />
      ) : (
        <>
          <View style={{ gap: 4, marginTop: 8 }}>
            <Text style={s.eyebrow}>{dateLabel(event.date).toUpperCase()}</Text>
            <Text style={s.subtitle}>{event.name}</Text>
            <Text style={s.muted}>
              {event.time} · {event.price}
            </Text>
          </View>
          {closed && (
            <Empty
              title="Booking closed"
              body="This event has already started. Choose an upcoming date."
            />
          )}
          <AdaptiveGrid minimum={400}>
            <SeatMap
              occupied={occupied}
              selected={seats}
              disabled={closed || saving}
              onToggle={id =>
                setSeats(v =>
                  v.includes(id) ? v.filter(seat => seat !== id) : [...v, id],
                )
              }
            />
            <View style={{ gap: 16 }}>
              <View style={s.card}>
                <Text style={s.muted}>Selected seats</Text>
                <Text style={s.text}>
                  {seats.length
                    ? seats.slice().sort().join(', ')
                    : 'None selected'}
                </Text>
              </View>
              <Button
                title={saving ? 'Saving…' : 'Confirm Reservation'}
                disabled={!seats.length || closed || saving}
                onPress={confirm}
              />
              {bookings.map(b => (
                <BookingCard key={b.id} booking={b} />
              ))}
            </View>
          </AdaptiveGrid>
        </>
      )}
    </Screen>
  );
}
