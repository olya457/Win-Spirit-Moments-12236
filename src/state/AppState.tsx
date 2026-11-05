import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';
export type Booking = { id: string; eventId: string; seats: string[] };
export type Order = {
  id: string;
  seat: string;
  createdAt: string;
  items: { productId: string; quantity: number; price: number }[];
};
type Item = { id: string; label: string; done: boolean; custom: boolean };
export type State = {
  onboarded: boolean;
  bookings: Booking[];
  cart: Record<string, number>;
  orders: Order[];
  checklist: Item[];
};
const initial: State = {
  onboarded: false,
  bookings: [],
  cart: {},
  orders: [],
  checklist: [
    'Phone',
    'Booking confirmation',
    'ID',
    'Wallet or payment card',
    'Keys',
    'Portable charger',
    'Light jacket',
    'Personal essentials',
  ].map((label, i) => ({ id: String(i), label, done: false, custom: false })),
};
const key = '@win-spirit/state/v1';
type Context = {
  state: State;
  ready: boolean;
  update: (fn: (s: State) => State) => Promise<boolean>;
};
const Context = createContext<Context | undefined>(undefined);
export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState(initial);
  const [ready, setReady] = useState(false);
  const current = useRef(initial);
  const storageHealthy = useRef(false);
  const queue = useRef(Promise.resolve());
  useEffect(() => {
    AsyncStorage.getItem(key)
      .then(raw => {
        if (raw) {
          const saved = JSON.parse(raw);
          if (
            !saved ||
            !Array.isArray(saved.bookings) ||
            !Array.isArray(saved.orders) ||
            !Array.isArray(saved.checklist) ||
            typeof saved.cart !== 'object'
          )
            throw new Error('Invalid saved data');
          current.current = { ...initial, ...saved };
          setState(current.current);
        }
        storageHealthy.current = true;
      })
      .catch(() =>
        Alert.alert(
          'Storage unavailable',
          'Your saved data could not be loaded. Please restart the app before making changes.',
        ),
      )
      .finally(() => setReady(true));
  }, []);
  const update = (fn: (s: State) => State) =>
    new Promise<boolean>(resolve => {
      queue.current = queue.current.then(async () => {
        try {
          if (!storageHealthy.current) throw new Error('Storage unavailable');
          const next = fn(current.current);
          await AsyncStorage.setItem(key, JSON.stringify(next));
          current.current = next;
          setState(next);
          resolve(true);
        } catch {
          Alert.alert(
            'Could not save',
            'Your changes were not saved. Please try again.',
          );
          resolve(false);
        }
      });
    });
  return (
    <Context.Provider value={{ state, ready, update }}>
      {children}
    </Context.Provider>
  );
}
export function useAppState() {
  const value = useContext(Context);
  if (!value) throw new Error('Missing state provider');
  return value;
}
export const newId = () =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
