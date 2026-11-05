import { NavigatorScreenParams, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
export type StackParams = {
  Main: undefined;
  Event: { eventId: string };
  Cart: undefined;
  Order: { orderId: string };
  Quiz: undefined;
};
export type TabParams = {
  Home: NavigatorScreenParams<StackParams>;
  Events: NavigatorScreenParams<StackParams>;
  Booking: { eventId?: string; selectionId?: number } | undefined;
  Buffet: NavigatorScreenParams<StackParams>;
  Finder: NavigatorScreenParams<StackParams>;
  Checklist: undefined;
};
export function useStack() {
  return useNavigation<NativeStackNavigationProp<StackParams>>();
}
export function useBook() {
  const navigation = useStack();
  return (eventId: string) =>
    navigation
      .getParent<BottomTabNavigationProp<TabParams>>()
      ?.navigate('Booking', { eventId, selectionId: Date.now() });
}
