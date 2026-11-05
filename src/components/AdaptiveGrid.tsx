import React, { useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { Reveal } from './Motion';
import { gridMetrics } from '../utils/layout';
export function AdaptiveGrid({
  children,
  minimum = 260,
  maximum = 2,
}: {
  children: React.ReactNode;
  minimum?: number;
  maximum?: number;
}) {
  const [width, setWidth] = useState(0);
  const { fontScale } = useWindowDimensions();
  const { itemWidth } = gridMetrics(width, minimum, maximum, 16, fontScale);
  return (
    <View
      onLayout={event => setWidth(event.nativeEvent.layout.width)}
      style={styles.grid}
    >
      {React.Children.toArray(children).map((child, index) => (
        <View
          key={React.isValidElement(child) ? child.key ?? index : index}
          style={{ width: width ? itemWidth : '100%', minWidth: 0 }}
        >
          <Reveal delay={Math.min(index, 5) * 45} style={{ flexGrow: 1 }}>
            {child}
          </Reveal>
        </View>
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    alignItems: 'stretch',
  },
});
