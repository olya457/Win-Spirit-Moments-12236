import React, { useState } from 'react';
import Renderer, { act } from 'react-test-renderer';
import { Pressable, Text, View } from 'react-native';
import { AdaptiveGrid } from '../src/components/AdaptiveGrid';
jest.setTimeout(30000);
function StatefulCard() {
  const [value, setValue] = useState(0);
  return (
    <Pressable testID="increment" onPress={() => setValue(value + 1)}>
      <Text testID="value">{value}</Text>
    </Pressable>
  );
}
test('keeps child state when a window unfolds and folds again', async () => {
  let tree: Renderer.ReactTestRenderer;
  await act(async () => {
    tree = Renderer.create(
      <AdaptiveGrid>
        <StatefulCard key="first" />
        <Text key="second">Second card</Text>
      </AdaptiveGrid>,
    );
  });
  const resize = async (width: number) => {
    await act(async () => {
      tree.root
        .findAllByType(View)
        .find(view => view.props.onLayout)
        ?.props.onLayout({ nativeEvent: { layout: { width } } });
    });
  };
  await resize(296);
  await act(async () =>
    tree.root.findByProps({ testID: 'increment' }).props.onPress(),
  );
  await resize(760);
  expect(tree!.root.findByProps({ testID: 'value' }).props.children).toBe(1);
  await resize(296);
  expect(tree!.root.findByProps({ testID: 'value' }).props.children).toBe(1);
  await act(async () => tree.unmount());
});
