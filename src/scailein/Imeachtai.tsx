import { CardImage } from '../components/CardImage';
import React, { useState } from 'react';
import { AdaptiveGrid } from '../components/AdaptiveGrid';
import { ResourceSection } from '../components/ResourceSection';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import {
  Back,
  Button,
  colors,
  Empty,
  EventCard,
  s,
  Screen,
} from '../components/ui';
import { events } from '../data/events';
import { StackParams, useBook, useStack } from '../navigation/types';
import { dateKey, dateLabel, startsAt, useNow } from '../utils/date';
export function EventsScreen() {
  const navigation = useStack();
  const now = useNow();
  const months = [
    ...new Set(
      events
        .filter(event => startsAt(event) > now)
        .map(event => event.date.slice(0, 7)),
    ),
  ];
  const [selectedMonth, setMonth] = useState('');
  const month = months.includes(selectedMonth) ? selectedMonth : months[0];
  return (
    <Screen>
      <View style={{ gap: 6 }}>
        <Text style={s.title}>Events</Text>
        <Text style={s.body}>Recurring evenings · every four weeks.</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8 }}
      >
        {months.map(value => (
          <Pressable
            key={value}
            accessibilityRole="button"
            accessibilityState={{ selected: month === value }}
            onPress={() => setMonth(value)}
            style={[
              s.card,
              {
                backgroundColor: month === value ? colors.primary : colors.panel,
              },
            ]}
          >
            <Text style={s.text}>
              {new Date(`${value}-01T12:00:00`).toLocaleDateString('en-US', {
                month: 'short',
                year: 'numeric',
              })}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
      {!months.length && (
        <Empty
          title="No upcoming events"
          body="The current program has ended. Check back for the next schedule."
        />
      )}
      <AdaptiveGrid>
        {events
          .filter(
            event =>
              event.date.startsWith(month ?? '') && startsAt(event) > now,
          )
          .map(event => (
            <EventCard
              key={event.id}
              event={event}
              onPress={() =>
                navigation.navigate('Event', { eventId: event.id })
              }
            />
          ))}
      </AdaptiveGrid>
    </Screen>
  );
}
export function EventScreen() {
  const { params } = useRoute<RouteProp<StackParams, 'Event'>>();
  const navigation = useStack();
  const book = useBook();
  const now = useNow();
  const event = events.find(e => e.id === params.eventId);
  return (
    <Screen>
      <Back onPress={() => navigation.goBack()} />
      {event ? (
        <>
          <AdaptiveGrid minimum={310}>
            <CardImage source={event.image} aspectRatio={1.48} />
            <View style={{ gap: 16 }}>
              {event.date === dateKey(new Date(now)) && (
                <View style={s.badge}>
                  <Text>Today</Text>
                </View>
              )}
              <View style={{ gap: 6 }}>
                <Text style={s.title}>{event.name}</Text>
                <Text style={s.muted}>
                  {dateLabel(event.date)} · {event.time}
                </Text>
                <Text style={{ color: colors.mint }}>{event.price}</Text>
              </View>
              {event.description.map((paragraph, i) => (
                <Text key={i} style={s.body}>
                  {paragraph}
                </Text>
              ))}
              <Button
                title={
                  startsAt(event) > now ? 'Reserve a Seat' : 'Booking closed'
                }
                disabled={startsAt(event) <= now}
                onPress={() => book(event.id)}
              />
            </View>
          </AdaptiveGrid>
          <ResourceSection eventId={event.seriesId ?? event.id} />
        </>
      ) : (
        <Empty title="Event unavailable" body="Please choose another event." />
      )}
    </Screen>
  );
}
