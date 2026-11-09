import { events, eventTemplates, scheduleEnd } from '../src/data/events';
import { recommend } from '../src/data/quiz';

test('six-month program has unique dates and preserves original booking identifiers', () => {
  expect(new Set(events.map(event => event.id)).size).toBe(events.length);
  expect(new Set(events.map(event => event.date)).size).toBe(events.length);
  expect(events.every(event => event.date <= scheduleEnd)).toBe(true);
  expect(events.some(event => event.date.startsWith('2027-05'))).toBe(true);
  for (const template of eventTemplates) {
    expect(events.find(event => event.id === template.id)?.date).toBe(
      template.date,
    );
    const occurrences = events.filter(event => event.seriesId === template.id);
    expect(occurrences.length).toBeGreaterThanOrEqual(6);
    for (let i = 1; i < occurrences.length; i++) {
      const previous = new Date(`${occurrences[i - 1].date}T12:00:00`);
      previous.setDate(previous.getDate() + 28);
      expect(previous.getTime()).toBe(
        new Date(`${occurrences[i].date}T12:00:00`).getTime(),
      );
      expect(occurrences[i].time).toBe(template.time);
      expect(occurrences[i].id).not.toBe(occurrences[i - 1].id);
    }
  }
});

test('recommendations retain scoring and return different series after the original program', () => {
  const result = recommend([3, 3, 3, 3, 3, 3], new Date(2027, 2, 1).getTime());
  expect(result.map(item => item.event.seriesId)).toEqual([
    'PaintTheNight',
    'CreativeSocial',
  ]);
  expect(result.map(item => item.score)).toEqual([18, 17]);
  expect(result.every(item => item.event.date >= '2027-03-01')).toBe(true);
});
