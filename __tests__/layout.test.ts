import { gridMetrics, windowLayout } from '../src/utils/layout';
import { resources } from '../src/data/resources';
import { events } from '../src/data/events';
test('grid never exceeds its available window across resizing and large text', () => {
  for (const width of [0, 240, 280, 296, 335, 390, 540, 660, 760, 1000, 1080]) {
    for (const scale of [1, 1.3, 2, 3]) {
      const { columns, itemWidth } = gridMetrics(width, 146, 4, 16, scale);
      expect(columns).toBeGreaterThanOrEqual(1);
      expect(columns).toBeLessThanOrEqual(4);
      expect(columns * itemWidth + (columns - 1) * 16).toBeLessThanOrEqual(
        width + 0.001,
      );
    }
  }
});
test('unfolding adds columns and folding returns to a readable single column', () => {
  expect(gridMetrics(296, 260, 2).columns).toBe(1);
  expect(gridMetrics(760, 260, 2).columns).toBe(2);
  expect(gridMetrics(296, 260, 2).columns).toBe(1);
  expect(gridMetrics(760, 260, 2, 16, 2).columns).toBe(1);
  expect(gridMetrics(1000, 146, 4).columns).toBe(4);
});
test('fractional Android measurements leave room for every card in the row', () => {
  // A 1080px display at 2.625 density, with 20dp padding on each side.
  const actualWidth = 1080 / 2.625 - 40;
  const measuredWidth = Math.fround(actualWidth);
  const { columns, itemWidth } = gridMetrics(measuredWidth, 146, 4);
  expect(columns).toBe(2);
  expect(columns * itemWidth + (columns - 1) * 16).toBeLessThanOrEqual(
    actualWidth,
  );
  expect(actualWidth - (columns * itemWidth + (columns - 1) * 16)).toBeLessThan(
    columns,
  );
});
test('landscape windows use a rail only when all six touch targets fit', () => {
  expect(windowLayout(320, 568).padding).toBe(12);
  expect(windowLayout(760, 380).rail).toBe(true);
  expect(windowLayout(760, 380, 2).rail).toBe(false);
  expect(windowLayout(960, 800).rail).toBe(true);
  expect(windowLayout(800, 960).rail).toBe(false);
  expect(windowLayout(844, 390).rail).toBe(true);
  expect(windowLayout(640, 280).rail).toBe(false);
  expect(windowLayout(900, 900).rail).toBe(false);
});
test('reading links use HTTPS and refer only to existing event categories', () => {
  expect(resources.length).toBeGreaterThanOrEqual(3);
  expect(new Set(resources.map(item => item.url)).size).toBe(resources.length);
  for (const resource of resources) {
    expect(resource.url).toMatch(/^https:\/\//);
    expect(
      resource.eventIds.every(id => events.some(event => event.id === id)),
    ).toBe(true);
  }
});
