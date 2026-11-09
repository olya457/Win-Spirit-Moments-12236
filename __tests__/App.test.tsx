import { events, eventTemplates } from '../src/data/events';
import { dailyOffers, menu, unitPrice } from '../src/data/menu';
import { recommend } from '../src/data/quiz';
import { startsAt } from '../src/utils/date';
test('contains the provided event program and complete buffet menu', () => {
  expect(eventTemplates).toHaveLength(12);
  expect(menu.filter(p => p.category === 'Snacks')).toHaveLength(12);
  expect(menu.filter(p => p.category === 'Drinks')).toHaveLength(8);
  for (const event of events) {
    expect(event.description).toHaveLength(2);
    expect(event.schedule).toHaveLength(6);
    expect(Number.isNaN(startsAt(event))).toBe(false);
  }
});
test('applies the correct daily offers without rounding to whole dollars', () => {
  const monday = new Date(2026, 10, 2, 12);
  expect(dailyOffers(monday).map(o => o.product.id)).toEqual([
    'MozzarellaSticks',
    'MintLemonade',
  ]);
  expect(unitPrice('MozzarellaSticks', monday)).toBe(6.4);
  expect(unitPrice('MintLemonade', monday)).toBe(4.5);
  expect(unitPrice('StillWater', monday)).toBe(3);
  expect(dailyOffers(new Date(2026, 10, 8, 12)).map(o => o.product.id)).toEqual(
    ['ChocolateBrownie', 'IcedLatte'],
  );
});
test('ranks creative answers and resolves ties by the nearest date', () => {
  const result = recommend([3, 3, 3, 3, 3, 3], new Date(2026, 10, 1).getTime());
  expect(result.map(r => r.event.id)).toEqual([
    'PaintTheNight',
    'CreativeSocial',
  ]);
  expect(result.map(r => r.score)).toEqual([18, 17]);
  const tied = recommend([3, 3, 3, 3, 1, 3], new Date(2026, 10, 1).getTime());
  expect(tied[0].event.id).toBe('CreativeSocial');
});
test('excludes events at their start time and returns at most two close matches', () => {
  const now = startsAt(events[2]);
  for (const answers of [
    [0, 0, 0, 0, 0, 0],
    [1, 1, 2, 1, 2, 1],
    [2, 2, 1, 2, 3, 2],
  ]) {
    const result = recommend(answers, now);
    expect(result.length).toBeLessThanOrEqual(2);
    expect(result.every(r => startsAt(r.event) > now)).toBe(true);
    if (result.length === 2)
      expect(result[0].score - result[1].score).toBeLessThanOrEqual(2);
  }
  expect(recommend([0, 0, 0, 0, 0, 0], new Date(2027, 5, 1).getTime())).toEqual(
    [],
  );
  expect(recommend([0, 0])).toEqual([]);
});
