import { CardImage } from '../components/CardImage';
import React, { useState } from 'react';
import { AdaptiveGrid } from '../components/AdaptiveGrid';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Back, Button, colors, Empty, Icon, s, Screen } from '../components/ui';
import { menu, unitPrice } from '../data/menu';
import { newId, useAppState } from '../state/AppState';
import { StackParams, useStack } from '../navigation/types';
import { money } from '../utils/date';
export function BuffetScreen() {
  const [category, setCategory] = useState<'Snacks' | 'Drinks'>('Snacks');
  const { state, update } = useAppState();
  const navigation = useStack();
  const count = Object.values(state.cart).reduce((a, b) => a + b, 0);
  return (
    <Screen motionKey={category}>
      <View style={s.between}>
        <Text style={s.title}>Buffet</Text>
        <Pressable
          accessibilityLabel={`Cart, ${count} items`}
          accessibilityRole="button"
          onPress={() => navigation.navigate('Cart')}
          style={[s.card, s.row, { padding: 10 }]}
        >
          <Icon name="cart" size={20} />
          <Text style={s.text}>{count}</Text>
        </Pressable>
      </View>
      <View style={[s.card, s.row, { padding: 4, gap: 4 }]}>
        {(['Snacks', 'Drinks'] as const).map(tab => (
          <View key={tab} style={{ flex: 1 }}>
            {tab === category ? (
              <Button title={tab} onPress={() => setCategory(tab)} />
            ) : (
              <Pressable
                onPress={() => setCategory(tab)}
                accessibilityRole="tab"
                accessibilityState={{ selected: false }}
                style={s.button}
              >
                <Text style={s.muted}>{tab}</Text>
              </Pressable>
            )}
          </View>
        ))}
      </View>
      <AdaptiveGrid minimum={146} maximum={4}>
        {menu
          .filter(p => p.category === category)
          .map(product => (
            <View
              key={product.id}
              style={[s.card, { flexGrow: 1, padding: 11 }]}
            >
              <CardImage
                source={product.image}
                aspectRatio={1}
                radius={5}
                resizeMode="contain"
              />
              <Text style={[s.text, { fontWeight: '600', flex: 1 }]}>
                {product.name}
              </Text>
              <Text style={s.muted}>
                {unitPrice(product.id) < product.price && (
                  <Text style={{ textDecorationLine: 'line-through' }}>
                    {money(product.price)}{' '}
                  </Text>
                )}
                <Text
                  style={
                    unitPrice(product.id) < product.price
                      ? { color: colors.gold }
                      : undefined
                  }
                >
                  {money(unitPrice(product.id))}
                </Text>
              </Text>
              <Button
                title={
                  state.cart[product.id]
                    ? `Add · ${state.cart[product.id]}`
                    : 'Add'
                }
                onPress={() => {
                  update(v => ({
                    ...v,
                    cart: {
                      ...v.cart,
                      [product.id]: (v.cart[product.id] ?? 0) + 1,
                    },
                  }));
                }}
              />
            </View>
          ))}
      </AdaptiveGrid>
    </Screen>
  );
}
export function CartScreen() {
  const { state, update } = useAppState();
  const navigation = useStack();
  const [seat, setSeat] = useState('');
  const [saving, setSaving] = useState(false);
  const items = menu.filter(p => state.cart[p.id] > 0);
  const total = items.reduce(
    (sum, p) => sum + state.cart[p.id] * unitPrice(p.id),
    0,
  );
  const change = (id: string, delta: number | null) =>
    update(v => {
      const cart = { ...v.cart };
      const quantity = delta === null ? 0 : (cart[id] ?? 0) + delta;
      if (quantity <= 0) delete cart[id];
      else cart[id] = quantity;
      return { ...v, cart };
    });
  const send = async () => {
    const value = seat.trim().toUpperCase();
    if (!/^[A-E][1-8]$/.test(value)) {
      Alert.alert('Enter a valid seat', 'Choose a seat from A1 to E8.');
      return;
    }
    if (saving || !items.length) return;
    setSaving(true);
    const id = newId();
    const ok = await update(v => {
      const orderItems = menu
        .filter(p => v.cart[p.id] > 0)
        .map(p => ({
          productId: p.id,
          quantity: v.cart[p.id],
          price: unitPrice(p.id),
        }));
      if (!orderItems.length) throw new Error('Empty cart');
      return {
        ...v,
        cart: {},
        orders: [
          ...v.orders,
          {
            id,
            seat: value,
            createdAt: new Date().toISOString(),
            items: orderItems,
          },
        ],
      };
    });
    setSaving(false);
    if (ok) navigation.replace('Order', { orderId: id });
  };
  return (
    <Screen>
      <Back onPress={() => navigation.goBack()} />
      <Text style={s.title}>Your Cart</Text>
      {!items.length ? (
        <>
          <Empty
            title="Your cart is empty"
            body="Add a snack or drink to get your evening started."
          />
          <Button
            title="Back to Buffet"
            onPress={() => navigation.popToTop()}
          />
        </>
      ) : (
        <>
          {items.map(p => (
            <View key={p.id} style={s.card}>
              <View style={s.between}>
                <Text style={[s.text, { fontWeight: '600', flex: 1 }]}>
                  {p.name}
                </Text>
                <Text style={s.text}>
                  {money(unitPrice(p.id) * state.cart[p.id])}
                </Text>
              </View>
              <Text style={s.muted}>{money(unitPrice(p.id))} each</Text>
              <View style={s.between}>
                <View style={s.row}>
                  <Button
                    title="−"
                    secondary
                    disabled={saving}
                    onPress={() => {
                      change(p.id, -1);
                    }}
                  />
                  <Text style={[s.text, { minWidth: 20, textAlign: 'center' }]}>
                    {state.cart[p.id]}
                  </Text>
                  <Button
                    title="+"
                    secondary
                    disabled={saving}
                    onPress={() => {
                      change(p.id, 1);
                    }}
                  />
                </View>
                <Pressable
                  disabled={saving}
                  onPress={() => {
                    change(p.id, null);
                  }}
                  style={{ padding: 8 }}
                >
                  <Text style={s.link}>Remove</Text>
                </Pressable>
              </View>
            </View>
          ))}
          <View style={[s.between, { marginVertical: 12 }]}>
            <Text style={s.subtitle}>Order total</Text>
            <Text style={s.subtitle}>{money(total)}</Text>
          </View>
          <Text style={s.muted}>Seat number (required)</Text>
          <TextInput
            accessibilityLabel="Seat number"
            placeholder="e.g. B3"
            placeholderTextColor={colors.muted}
            autoCapitalize="characters"
            autoCorrect={false}
            maxLength={2}
            value={seat}
            onChangeText={setSeat}
            style={s.input}
          />
          <Text style={s.muted}>
            Orders are saved on this device. Show your order to the buffet team
            to place it.
          </Text>
          <Button
            title={saving ? 'Saving…' : 'Save Order'}
            disabled={saving || !seat.trim()}
            onPress={send}
          />
        </>
      )}
      {state.orders.length > 0 && (
        <>
          <Text style={[s.subtitle, { marginTop: 16 }]}>Your Orders</Text>
          {state.orders
            .slice()
            .reverse()
            .map(order => (
              <Pressable
                key={order.id}
                onPress={() =>
                  navigation.navigate('Order', { orderId: order.id })
                }
                style={s.card}
              >
                <Text style={s.text}>
                  Seat {order.seat} ·{' '}
                  {money(
                    order.items.reduce(
                      (sum, i) => sum + i.price * i.quantity,
                      0,
                    ),
                  )}
                </Text>
                <Text style={s.muted}>
                  {new Date(order.createdAt).toLocaleString('en-US')}
                </Text>
              </Pressable>
            ))}
        </>
      )}
    </Screen>
  );
}
export function OrderScreen() {
  const { params } = useRoute<RouteProp<StackParams, 'Order'>>();
  const { state } = useAppState();
  const navigation = useStack();
  const order = state.orders.find(o => o.id === params.orderId);
  return (
    <Screen>
      <Text style={s.title}>Order Saved</Text>
      {order ? (
        <View style={s.card}>
          <Text style={s.eyebrow}>SAVED ON THIS DEVICE</Text>
          <Text style={s.text}>
            Seat <Text style={{ fontWeight: '700' }}>{order.seat}</Text>
          </Text>
          <Text style={s.muted}>
            Show this order to the buffet team. It has not been sent to a
            server.
          </Text>
          {order.items.map(item => (
            <View
              key={item.productId}
              style={[
                s.between,
                {
                  paddingVertical: 12,
                  borderBottomWidth: 1,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text style={[s.text, { flex: 1 }]}>
                {item.quantity} ×{' '}
                {menu.find(p => p.id === item.productId)?.name}
              </Text>
              <Text style={s.text}>{money(item.price * item.quantity)}</Text>
            </View>
          ))}
          <View style={[s.between, { paddingVertical: 8 }]}>
            <Text style={s.subtitle}>Total</Text>
            <Text style={s.subtitle}>
              {money(
                order.items.reduce((sum, i) => sum + i.price * i.quantity, 0),
              )}
            </Text>
          </View>
        </View>
      ) : (
        <Empty
          title="Order unavailable"
          body="Return to the buffet to create an order."
        />
      )}
      <Button title="Back to Buffet" onPress={() => navigation.popToTop()} />
    </Screen>
  );
}
