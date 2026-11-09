import React from 'react';
import Renderer, { act } from 'react-test-renderer';
import { Image, StyleSheet, View } from 'react-native';
import { CardImage } from '../src/components/CardImage';
jest.setTimeout(30000);
test('sizes the image from its card frame and updates it when the card resizes', async () => {
  let tree: Renderer.ReactTestRenderer;
  await act(async () => {
    tree = Renderer.create(
      <CardImage
        source={require('../src/iomhanna/greim-sicin.png')}
        resizeMode="contain"
      />,
    );
  });
  const frame = () =>
    tree.root.findAllByType(View).find(view => view.props.onLayout)!;
  expect(tree!.root.findAllByType(Image)).toHaveLength(0);
  expect(StyleSheet.flatten(frame().props.style).overflow).toBe('hidden');
  for (const width of [150, 320, 128]) {
    await act(async () =>
      frame().props.onLayout({
        nativeEvent: { layout: { width, height: width } },
      }),
    );
    const photo = tree!.root.findByType(Image);
    expect(StyleSheet.flatten(photo.props.style)).toMatchObject({
      width,
      height: width,
      position: 'absolute',
    });
    expect(photo.props.resizeMode).toBe('contain');
  }
  await act(async () => tree.unmount());
});
