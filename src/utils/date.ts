import { useEffect, useState } from 'react';
import { Event } from '../data/events';
export const startsAt = (event: Event) =>
  new Date(`${event.date}T${event.time}:00`).getTime();
export const dateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
    2,
    '0',
  )}-${String(date.getDate()).padStart(2, '0')}`;
export const dateLabel = (date: string) =>
  new Date(`${date}T12:00:00`).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
export const money = (amount: number) =>
  `$${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;
export function useNow() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  return now;
}
