import React from 'react';
import Renderer, { act } from 'react-test-renderer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';
import { AppStateProvider, useAppState } from '../src/state/AppState';
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest'),
);
let context: ReturnType<typeof useAppState>;
function Consumer() {
  context = useAppState();
  return null;
}
async function mount() {
  let root: Renderer.ReactTestRenderer;
  await act(async () => {
    root = Renderer.create(
      <AppStateProvider>
        <Consumer />
      </AppStateProvider>,
    );
  });
  return root!;
}
beforeEach(async () => {
  jest.clearAllMocks();
  await AsyncStorage.clear();
});
test('persists user data across a fresh provider instance', async () => {
  const root = await mount();
  await act(async () => {
    await context.update(s => ({
      ...s,
      onboarded: true,
      cart: { StillWater: 2 },
      bookings: [{ id: 'booking', eventId: 'MidnightJazz', seats: ['A2'] }],
      checklist: s.checklist.map((item, i) =>
        i === 0 ? { ...item, done: true } : item,
      ),
    }));
  });
  await act(async () => root.unmount());
  const restored = await mount();
  expect(context.state.onboarded).toBe(true);
  expect(context.state.cart.StillWater).toBe(2);
  expect(context.state.bookings[0].seats).toEqual(['A2']);
  expect(context.state.checklist[0].done).toBe(true);
  await act(async () => restored.unmount());
});
test('serializes rapid edits without losing cart increments', async () => {
  const root = await mount();
  await act(async () => {
    await Promise.all(
      Array.from({ length: 10 }, () =>
        context.update(s => ({
          ...s,
          cart: { StillWater: (s.cart.StillWater ?? 0) + 1 },
        })),
      ),
    );
  });
  expect(context.state.cart.StillWater).toBe(10);
  await act(async () => root.unmount());
});
test('does not confirm a change when persistence fails', async () => {
  const root = await mount();
  const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  jest
    .spyOn(AsyncStorage, 'setItem')
    .mockRejectedValueOnce(new Error('Disk unavailable'));
  let result = true;
  await act(async () => {
    result = await context.update(s => ({ ...s, onboarded: true }));
  });
  expect(result).toBe(false);
  expect(context.state.onboarded).toBe(false);
  expect(alert).toHaveBeenCalled();
  alert.mockRestore();
  await act(async () => root.unmount());
});
