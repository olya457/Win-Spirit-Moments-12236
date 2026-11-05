import React, { useRef } from 'react';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { useIsFocused } from '@react-navigation/native';
import { Reveal } from './Motion';
import { useReducedMotion } from '../hooks/useMotion';
import { windowLayout } from '../utils/layout';
import {
  Animated,
  useWindowDimensions,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  ViewStyle,
  StyleProp,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import {
  House,
  CalendarDays,
  Armchair,
  CupSoda,
  Compass,
  ListChecks,
  ShoppingCart,
  ChevronLeft,
} from 'lucide-react-native';
import { Event } from '../data/events';
import { dateKey, dateLabel } from '../utils/date';
export const colors = {
  bg: '#0b0910',
  panel: '#161120',
  border: '#352a45',
  text: '#f4f0fa',
  muted: '#a79db8',
  purple: '#934df5',
  pink: '#f448bc',
  blue: '#6388ff',
};
export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: {
    padding: 20,
    paddingBottom: 28,
    gap: 16,
    width: '100%',
    maxWidth: 1080,
    alignSelf: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: -0.7,
  },
  subtitle: { fontSize: 20, fontWeight: '600', color: colors.text },
  text: { fontSize: 16, color: colors.text, lineHeight: 24 },
  muted: { fontSize: 14, color: colors.muted, lineHeight: 21 },
  body: { fontSize: 16, color: colors.muted, lineHeight: 25 },
  eyebrow: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
    color: colors.pink,
  },
  card: {
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 16,
    gap: 8,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  between: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  input: {
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    padding: 14,
    color: colors.text,
    fontSize: 16,
    minHeight: 48,
  },
  hero: { width: '100%', aspectRatio: 1.48, borderRadius: 6 },
  link: { color: colors.pink, fontSize: 14 },
  button: {
    minHeight: 48,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  buttonText: {
    textAlign: 'center',
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  badge: {
    backgroundColor: colors.pink,
    borderRadius: 3,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: 'flex-start',
  },
});
export function Screen({
  children,
  motionKey = 0,
}: {
  children: React.ReactNode;
  motionKey?: string | number;
}) {
  const focused = useIsFocused();
  const tabBarHeight = useBottomTabBarHeight();
  const { width, height } = useWindowDimensions();
  const { padding } = windowLayout(width, height);
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={s.screen}>
      <KeyboardAvoidingView
        style={s.screen}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          contentInsetAdjustmentBehavior="never"
          automaticallyAdjustKeyboardInsets
          keyboardShouldPersistTaps="handled"
        >
          <Reveal
            active={focused}
            revision={motionKey}
            style={[
              s.content,
              { padding, paddingBottom: padding + tabBarHeight + 20 },
            ]}
          >
            {children}
          </Reveal>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
export function Button({
  title,
  onPress,
  disabled = false,
  secondary = false,
  style,
}: {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  secondary?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const reduced = useReducedMotion();
  const animatePress = (value: number) => {
    scale.stopAnimation();
    Animated.spring(scale, {
      toValue: reduced ? 1 : value,
      useNativeDriver: true,
      speed: 32,
      bounciness: 4,
    }).start();
  };
  return (
    <Animated.View style={[style, { transform: [{ scale }] }]}>
      <Pressable
        onPressIn={() => animatePress(0.97)}
        onPressOut={() => animatePress(1)}
        accessibilityRole="button"
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPress={onPress}
        style={({ pressed }) => [
          s.button,
          { opacity: pressed ? 0.85 : 1, overflow: 'hidden' },
          secondary && { borderWidth: 1, borderColor: colors.border },
        ]}
      >
        <LinearGradient
          pointerEvents="none"
          colors={
            disabled
              ? ['#231b30', '#231b30']
              : secondary
              ? ['#241b30', '#21192d']
              : ['#9b50f8', '#8c49ef']
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        <Text style={[s.buttonText, disabled && { color: colors.muted }]}>
          {title}
        </Text>
      </Pressable>
    </Animated.View>
  );
}
export function Back({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[s.row, { minHeight: 44, alignSelf: 'flex-start' }]}
    >
      <Icon name="back" color={colors.text} />
      <Text style={s.text}>Back</Text>
    </Pressable>
  );
}
export function EventCard({
  event,
  onPress,
  children,
}: {
  event: Event;
  onPress?: () => void;
  children?: React.ReactNode;
}) {
  const today = event.date === dateKey(new Date());
  return (
    <View
      style={[
        s.card,
        { padding: 12 },
        today && { borderColor: colors.purple, backgroundColor: '#211731' },
      ]}
    >
      <Pressable
        disabled={!onPress}
        accessibilityRole="button"
        onPress={onPress}
        style={{ gap: 8 }}
      >
        <Image
          source={event.image}
          style={{ width: '100%', aspectRatio: 2, borderRadius: 5 }}
        />
        {today && (
          <View style={s.badge}>
            <Text style={{ color: '#170b1b', fontSize: 12, fontWeight: '600' }}>
              Today
            </Text>
          </View>
        )}
        <Text style={s.subtitle}>{event.name}</Text>
        <Text style={s.muted}>
          {dateLabel(event.date)} · {event.time}
        </Text>
        <Text style={{ color: colors.blue, fontSize: 14 }}>{event.price}</Text>
      </Pressable>
      {children}
    </View>
  );
}
export function Empty({ title, body }: { title: string; body: string }) {
  return (
    <View style={[s.card, { paddingVertical: 26, alignItems: 'center' }]}>
      <Text style={[s.subtitle, { textAlign: 'center' }]}>{title}</Text>
      <Text style={[s.body, { textAlign: 'center' }]}>{body}</Text>
    </View>
  );
}
export function Icon({
  name,
  color = colors.muted,
  size = 24,
}: {
  name: string;
  color?: string;
  size?: number;
}) {
  const icons = {
    Home: House,
    Events: CalendarDays,
    Booking: Armchair,
    Buffet: CupSoda,
    Finder: Compass,
    Checklist: ListChecks,
    cart: ShoppingCart,
    back: ChevronLeft,
  };
  const Glyph = icons[name as keyof typeof icons] ?? House;
  return <Glyph size={size} color={color} strokeWidth={1.9} />;
}
