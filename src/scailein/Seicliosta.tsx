import React, { useState } from 'react';
import { ProgressBar } from '../components/Motion';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import { Button, colors, s, Screen } from '../components/ui';
import { newId, useAppState } from '../state/AppState';
export function ChecklistScreen() {
  const { state, update } = useAppState();
  const [text, setText] = useState('');
  const [adding, setAdding] = useState(false);
  const done = state.checklist.filter(i => i.done).length;
  const add = async () => {
    const label = text.trim();
    if (!label || adding) return;
    if (
      state.checklist.some(i => i.label.toLowerCase() === label.toLowerCase())
    ) {
      Alert.alert(
        'Already on your list',
        'This item is already in your checklist.',
      );
      return;
    }
    setAdding(true);
    const ok = await update(v => ({
      ...v,
      checklist: [
        ...v.checklist,
        { id: newId(), label, done: false, custom: true },
      ],
    }));
    setAdding(false);
    if (ok) setText('');
  };
  return (
    <Screen>
      <View style={{ gap: 6 }}>
        <Text style={s.title}>Checklist</Text>
        <Text style={s.body}>
          {done} of {state.checklist.length} ready
        </Text>
      </View>
      <View
        style={{
          height: 4,
          borderRadius: 2,
          backgroundColor: colors.border,
          overflow: 'hidden',
        }}
      >
        <ProgressBar value={done / state.checklist.length} />
      </View>
      <View style={[s.card, { padding: 0, gap: 0, overflow: 'hidden' }]}>
        {state.checklist.map((item, index) => (
          <View
            key={item.id}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              borderTopWidth: index ? 1 : 0,
              borderColor: colors.border,
            }}
          >
            <Pressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: item.done }}
              onPress={() => {
                update(v => ({
                  ...v,
                  checklist: v.checklist.map(i =>
                    i.id === item.id ? { ...i, done: !i.done } : i,
                  ),
                }));
              }}
              style={[s.row, { flex: 1, padding: 16, minHeight: 57 }]}
            >
              <View
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 4,
                  borderWidth: 1,
                  borderColor: item.done ? colors.accent : colors.muted,
                  backgroundColor: item.done ? colors.primary : 'transparent',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {item.done && <Text style={{ color: 'white' }}>✓</Text>}
              </View>
              <Text
                style={[
                  s.text,
                  { flex: 1 },
                  item.done && {
                    color: colors.muted,
                    textDecorationLine: 'line-through',
                  },
                ]}
              >
                {item.label}
              </Text>
            </Pressable>
            {item.custom && (
              <Pressable
                onPress={() => {
                  update(v => ({
                    ...v,
                    checklist: v.checklist.filter(i => i.id !== item.id),
                  }));
                }}
                style={{ padding: 12 }}
              >
                <Text style={s.link}>Remove</Text>
              </Pressable>
            )}
          </View>
        ))}
      </View>
      <Text style={[s.muted, { marginTop: 12 }]}>Add your own item</Text>
      <View style={s.row}>
        <TextInput
          accessibilityLabel="New checklist item"
          value={text}
          onChangeText={setText}
          placeholder="e.g. Umbrella"
          placeholderTextColor={colors.muted}
          maxLength={100}
          style={[s.input, { flex: 1 }]}
          onSubmitEditing={add}
          returnKeyType="done"
        />
        <Button title="Add" disabled={!text.trim() || adding} onPress={add} />
      </View>
    </Screen>
  );
}
