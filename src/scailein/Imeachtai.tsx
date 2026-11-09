import { CardImage } from '../components/CardImage';
import React from 'react';
import { AdaptiveGrid } from '../components/AdaptiveGrid';
import { ResourceSection } from '../components/ResourceSection';
import { Text, View } from 'react-native';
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
  return (
    <Screen>
      <View style={{ gap: 6 }}>
        <Text style={s.title}>Events</Text>
        <Text style={s.body}>Upcoming nights at Win Spirit.</Text>
      </View>
      <AdaptiveGrid>
        {events.map(event => (
          <EventCard
            key={event.id}
            event={event}
            onPress={() => navigation.navigate('Event', { eventId: event.id })}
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
                <Text style={{ color: colors.blue }}>{event.price}</Text>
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
          <ResourceSection eventId={event.id} />
        </>
      ) : (
        <Empty title="Event unavailable" body="Please choose another event." />
      )}
    </Screen>
  );
}
