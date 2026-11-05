import React from 'react';
import { Text, View } from 'react-native';
import { Booking } from '../state/AppState';
import { events } from '../data/events';
import { dateLabel } from '../utils/date';
import { Button, s } from './ui';
export function BookingCard({
  booking,
  onPress,
}: {
  booking: Booking;
  onPress?: () => void;
}) {
  const event = events.find(e => e.id === booking.eventId);
  if (!event) return null;
  return (
    <View style={s.card}>
      <Text style={s.eyebrow}>RESERVATION CONFIRMED</Text>
      <Text style={s.subtitle}>{event.name}</Text>
      <Text style={s.muted}>
        {dateLabel(event.date)} · {event.time}
      </Text>
      <Text style={s.text}>Seats: {booking.seats.join(', ')}</Text>
      <Text style={s.muted}>
        Saved on this device. Confirm availability with the venue.
      </Text>
      {onPress && <Button title="View Booking" secondary onPress={onPress} />}
    </View>
  );
}
