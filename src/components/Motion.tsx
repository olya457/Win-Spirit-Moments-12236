import { colors } from '../theme/colors';
import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleProp, ViewStyle } from 'react-native';
import { useReducedMotion } from '../hooks/useMotion';
export function Reveal({
  children,
  active = true,
  revision = 0,
  delay = 0,
  style,
}: {
  children: React.ReactNode;
  active?: boolean;
  revision?: string | number;
  delay?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const reduced = useReducedMotion();
  const progress = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    progress.stopAnimation();
    if (reduced || !active) {
      progress.setValue(1);
      return;
    }
    progress.setValue(0);
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: 420,
      delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [active, delay, progress, reduced, revision]);
  return (
    <Animated.View
      style={[
        style,
        {
          opacity: progress,
          transform: [
            {
              translateY: progress.interpolate({
                inputRange: [0, 1],
                outputRange: [16, 0],
              }),
            },
          ],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}
export function ProgressBar({ value }: { value: number }) {
  const reduced = useReducedMotion();
  const progress = useRef(new Animated.Value(value)).current;
  useEffect(() => {
    const animation = Animated.timing(progress, {
      toValue: Math.max(0, Math.min(1, value)),
      duration: reduced ? 0 : 320,
      useNativeDriver: false,
      easing: Easing.out(Easing.cubic),
    });
    animation.start();
    return () => animation.stop();
  }, [progress, reduced, value]);
  return (
    <Animated.View
      style={{
        height: 4,
        borderRadius: 2,
        backgroundColor: colors.accent,
        width: progress.interpolate({
          inputRange: [0, 1],
          outputRange: ['0%', '100%'],
        }),
      }}
    />
  );
}
