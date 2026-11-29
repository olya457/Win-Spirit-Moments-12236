import { CardImage } from '../components/CardImage';
import React from 'react';
import { ResourceSection } from '../components/ResourceSection';
import { AdaptiveGrid } from '../components/AdaptiveGrid';
import { Pressable, Text, View } from 'react-native';
import { Button, colors, Empty, s, Screen } from '../components/ui';
import { events } from '../data/events';
import { dailyOffers, unitPrice } from '../data/menu';
import { dateKey, dateLabel, money, startsAt, useNow } from '../utils/date';
import { useAppState } from '../state/AppState';
import { useBook, useStack, TabParams } from '../navigation/types';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { BookingCard } from '../components/BookingCard';
export function HomeScreen() {
  const now = useNow();
  const { state, update } = useAppState();
  const navigation = useStack();
  const book = useBook();
  const today = events.find(e => e.date === dateKey(new Date(now)));
  const event = today ?? events.find(e => startsAt(e) > now);
  const remaining = event
    ? Math.max(0, Math.floor((startsAt(event) - now) / 1000))
    : 0;
  return (
    <Screen>
      {!today && (
        <Empty
          title="A quiet night at Eventful Moments"
          body="There is no event today. Discover the next evening below."
        />
      )}
      {event && (
        <AdaptiveGrid minimum={310}>
          <Pressable
            onPress={() => navigation.navigate('Event', { eventId: event.id })}
          >
            <CardImage source={event.image} aspectRatio={1.48} />
          </Pressable>
          <View style={{ gap: 16 }}>
            <View style={{ gap: 6 }}>
              <Text style={s.eyebrow}>
                {today ? 'TODAY AT EVENTFUL MOMENTS' : 'UP NEXT AT EVENTFUL MOMENTS'}
              </Text>
              <Text style={s.title}>{event.name}</Text>
              <Text style={s.muted}>
                {dateLabel(event.date)} · {event.time}
              </Text>
            </View>
            <Text style={s.body}>{event.description[0]}</Text>
            <View style={s.card}>
              <Text style={s.muted}>
                {remaining > 0 ? 'Starts in' : 'This event has started'}
              </Text>
              {remaining > 0 && (
                <View style={s.row}>
                  {[
                    Math.floor(remaining / 3600),
                    Math.floor(remaining / 60) % 60,
                    remaining % 60,
                  ].map((value, i) => (
                    <View
                      key={i}
                      style={{
                        flex: 1,
                        backgroundColor: colors.raised,
                        borderRadius: 6,
                        paddingVertical: 10,
                        alignItems: 'center',
                      }}
                    >
                      <Text
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        minimumFontScale={0.5}
                        style={[s.title, { fontSize: 32 }]}
                      >
                        {String(value).padStart(2, '0')}
                      </Text>
                      <Text style={[s.muted, { fontSize: 12 }]}>
                        {['Hours', 'Minutes', 'Seconds'][i]}
                      </Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
            <Button
              title="Buy Tickets"
              disabled={remaining === 0}
              onPress={() => book(event.id)}
            />
          </View>
        </AdaptiveGrid>
      )}
      {state.bookings.length > 0 && (
        <>
          <Text style={[s.subtitle, { marginTop: 16 }]}>Your Bookings</Text>
          {state.bookings.map(b => (
            <BookingCard
              key={b.id}
              booking={b}
              onPress={() => book(b.eventId)}
            />
          ))}
        </>
      )}
      {event && (
        <>
          <Text style={[s.subtitle, { marginTop: 16 }]}>
            {today ? 'Tonight’s Schedule' : 'Upcoming Schedule'}
          </Text>
          <View style={[s.card, { padding: 0, gap: 0 }]}>
            {event.schedule.map((item, i) => (
              <View
                key={item.time}
                style={[
                  s.row,
                  {
                    padding: 14,
                    borderBottomWidth: i === event.schedule.length - 1 ? 0 : 1,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Text
                  style={{
                    color: colors.accent,
                    fontSize: 16,
                    fontWeight: '600',
                    minWidth: 48,
                  }}
                >
                  {item.time}
                </Text>
                <Text style={[s.text, { flex: 1 }]}>{item.title}</Text>
              </View>
            ))}
          </View>
        </>
      )}
      <Text style={[s.subtitle, { marginTop: 16 }]}>Daily Offers</Text>
      <AdaptiveGrid minimum={150}>
        {dailyOffers(new Date(now)).map(({ product, discount }) => (
          <View key={product.id} style={[s.card, { flex: 1, padding: 10 }]}>
            <CardImage
              source={product.image}
              aspectRatio={1}
              radius={5}
              resizeMode="contain"
            />
            <Text style={s.eyebrow}>
              {product.category === 'Drinks' ? 'Drink' : 'Snack'} of the Day
            </Text>
            <Text style={[s.text, { fontWeight: '600', flex: 1 }]}>
              {product.name}
            </Text>
            <Text style={s.link}>
              <Text style={[s.muted, { textDecorationLine: 'line-through' }]}>
                {money(product.price)}
              </Text>{' '}
              {money(unitPrice(product.id, new Date(now)))} · −{discount}%
            </Text>
            <Button
              title={
                state.cart[product.id]
                  ? `Add · ${state.cart[product.id]} in cart`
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
      <Pressable
        style={{ paddingVertical: 8 }}
        onPress={() =>
          navigation
            .getParent<BottomTabNavigationProp<TabParams>>()
            ?.navigate('Buffet', { screen: 'Main' })
        }
      >
        <Text style={{ color: colors.mint }}>Open buffet and cart</Text>
      </Pressable>
      <ResourceSection />
    </Screen>
  );
}
