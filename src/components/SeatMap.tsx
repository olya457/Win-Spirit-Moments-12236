import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useReducedMotion } from '../hooks/useMotion';
import { colors, s } from './ui';
function Seat({
  id,
  selected,
  taken,
  disabled,
  aisle,
  onPress,
}: {
  id: string;
  selected: boolean;
  taken: boolean;
  disabled: boolean;
  aisle: boolean;
  onPress: () => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const reduced = useReducedMotion();
  useEffect(() => {
    scale.stopAnimation();
    if (reduced) {
      scale.setValue(1);
      return;
    }
    const animation = Animated.sequence([
      Animated.timing(scale, {
        toValue: selected ? 1.07 : 1,
        duration: 110,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        speed: 22,
        bounciness: 7,
        useNativeDriver: true,
      }),
    ]);
    animation.start();
    return () => animation.stop();
  }, [reduced, scale, selected]);
  return (
    <Animated.View
      style={[
        styles.seatSlot,
        aisle && styles.aisle,
        { transform: [{ scale }] },
      ]}
    >
      <Pressable
        accessibilityRole="checkbox"
        accessibilityLabel={`Seat ${id}${taken ? ', occupied' : ''}`}
        accessibilityState={{ checked: selected, disabled: disabled || taken }}
        disabled={disabled || taken}
        onPress={onPress}
        style={[
          styles.seat,
          {
            borderColor: selected
              ? colors.accent
              : taken
              ? colors.border
              : colors.muted,
            backgroundColor: selected
              ? colors.primary
              : taken
              ? colors.bg
              : colors.panel,
          },
        ]}
      >
        <Text
          style={[
            styles.seatLabel,
            { color: taken ? colors.muted : colors.text },
          ]}
        >
          {id}
        </Text>
      </Pressable>
    </Animated.View>
  );
}
export function SeatMap({
  occupied,
  selected,
  disabled,
  onToggle,
}: {
  occupied: string[];
  selected: string[];
  disabled: boolean;
  onToggle: (id: string) => void;
}) {
  const [width, setWidth] = useState(0);
  const { fontScale } = useWindowDimensions();
  const boardWidth = Math.max(width, 440 * Math.max(1, fontScale));
  return (
    <View style={s.card}>
      <View onLayout={event => setWidth(event.nativeEvent.layout.width)}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator
          persistentScrollbar
        >
          <View style={[styles.board, { width: boardWidth }]}>
            <View style={styles.stage}>
              <Text style={[s.muted, styles.stageLabel]}>STAGE</Text>
            </View>
            {['A', 'B', 'C', 'D', 'E'].map(row => (
              <View key={row} style={styles.row}>
                <Text style={[s.muted, styles.rowLabel]}>{row}</Text>
                {Array.from({ length: 8 }, (_, i) => {
                  const id = `${row}${i + 1}`;
                  return (
                    <Seat
                      key={id}
                      id={id}
                      selected={selected.includes(id)}
                      taken={occupied.includes(id)}
                      disabled={disabled}
                      aisle={i === 4}
                      onPress={() => onToggle(id)}
                    />
                  );
                })}
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
      {width > 0 && boardWidth > width && (
        <Text style={s.muted}>Swipe the hall sideways to see every seat.</Text>
      )}
      <View style={styles.legend}>
        {['Available', 'Occupied', 'Selected'].map((label, i) => (
          <View key={label} style={s.row}>
            <View
              style={[
                styles.swatch,
                {
                  borderColor: i === 0 ? colors.muted : colors.border,
                  backgroundColor: i === 2 ? colors.accent : 'transparent',
                },
              ]}
            />
            <Text style={s.muted}>{label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  board: { gap: 12, paddingVertical: 8 },
  stage: {
    marginHorizontal: 18,
    padding: 8,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 5,
    backgroundColor: colors.raised,
  },
  stageLabel: { textAlign: 'center', letterSpacing: 5 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  rowLabel: { width: 18 },
  seatSlot: { flex: 1 },
  aisle: { marginLeft: 12 },
  seat: {
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    borderWidth: 1,
  },
  seatLabel: { fontSize: 12 },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'center',
  },
  swatch: { width: 12, height: 12, borderWidth: 1, borderRadius: 3 },
});
