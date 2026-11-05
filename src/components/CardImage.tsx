import React, { useState } from 'react';
import {
  Image,
  ImageResizeMode,
  ImageSourcePropType,
  StyleSheet,
  View,
} from 'react-native';
export function CardImage({
  source,
  aspectRatio = 1,
  radius = 6,
  resizeMode = 'cover',
}: {
  source: ImageSourcePropType;
  aspectRatio?: number;
  radius?: number;
  resizeMode?: ImageResizeMode;
}) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  return (
    <View
      collapsable={false}
      onLayout={({ nativeEvent: { layout } }) =>
        setSize(previous =>
          previous.width === layout.width && previous.height === layout.height
            ? previous
            : { width: layout.width, height: layout.height },
        )
      }
      style={[styles.frame, { aspectRatio, borderRadius: radius }]}
    >
      {size.width > 0 && size.height > 0 && (
        <Image
          source={source}
          resizeMode={resizeMode}
          style={[styles.image, size]}
        />
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  frame: { alignSelf: 'stretch', overflow: 'hidden', position: 'relative' },
  image: { position: 'absolute', top: 0, left: 0 },
});
