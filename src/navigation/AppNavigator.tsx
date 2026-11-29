import React from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';
import { useReducedMotion } from '../hooks/useMotion';
import { windowLayout } from '../utils/layout';
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import {
  BottomTabBar,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, Icon } from '../components/ui';
import { HomeScreen } from '../scailein/Baile';
import { EventScreen, EventsScreen } from '../scailein/Imeachtai';
import { BookingScreen } from '../scailein/Airithint';
import { BuffetScreen, CartScreen, OrderScreen } from '../scailein/Bufa';
import { FinderScreen, QuizScreen } from '../scailein/Aimsitheoir';
import { ChecklistScreen } from '../scailein/Seicliosta';
import { StackParams, TabParams } from './types';
const Tab = createBottomTabNavigator<TabParams>();
const Stack = createNativeStackNavigator<StackParams>();
function SectionStack({ screen }: { screen: React.ComponentType }) {
  const reduced = useReducedMotion();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.bg },
        animation: reduced ? 'none' : 'slide_from_right',
      }}
    >
      <Stack.Screen name="Main" component={screen} />
      <Stack.Screen name="Event" component={EventScreen} />
      {screen === BuffetScreen && (
        <Stack.Group>
          <Stack.Screen name="Cart" component={CartScreen} />
          <Stack.Screen name="Order" component={OrderScreen} />
        </Stack.Group>
      )}
      {screen === FinderScreen && (
        <Stack.Screen name="Quiz" component={QuizScreen} />
      )}
    </Stack.Navigator>
  );
}
const Home = () => <SectionStack screen={HomeScreen} />;
const Events = () => <SectionStack screen={EventsScreen} />;
const Buffet = () => <SectionStack screen={BuffetScreen} />;
const Finder = () => <SectionStack screen={FinderScreen} />;
export function AppNavigator() {
  const insets = useSafeAreaInsets();
  const { width, height, fontScale } = useWindowDimensions();
  const layout = windowLayout(width, height, fontScale);
  const rail =
    layout.rail && (height - insets.top - insets.bottom) / fontScale >= 320;
  const compactRail = height - insets.top - insets.bottom < 400;
  const reduced = useReducedMotion();
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <NavigationContainer
        theme={{
          ...DarkTheme,
          colors: {
            ...DarkTheme.colors,
            primary: colors.accent,
            background: colors.bg,
            card: colors.panel,
            text: colors.text,
            border: colors.border,
          },
        }}
      >
        <Tab.Navigator
          tabBar={props =>
            rail ? (
              <View
                style={{
                  backgroundColor: colors.bg,
                  paddingTop: insets.top + 12,
                  paddingBottom: Math.max(20, insets.bottom),
                  paddingRight: Math.max(12, insets.right),
                  paddingLeft: 12,
                  justifyContent: 'center',
                }}
              >
                <View
                  style={{
                    width: 72,
                    paddingVertical: compactRail ? 6 : 12,
                    gap: compactRail ? 2 : 8,
                    alignItems: 'center',
                    borderRadius: 22,
                    borderWidth: 1,
                    borderColor: colors.border,
                    backgroundColor: colors.panel,
                  }}
                >
                  {props.state.routes.map((route, index) => {
                    const focused = props.state.index === index;
                    return (
                      <Pressable
                        key={route.key}
                        accessibilityRole="tab"
                        accessibilityLabel={route.name}
                        accessibilityState={{ selected: focused }}
                        onPress={() => {
                          const event = props.navigation.emit({
                            type: 'tabPress',
                            target: route.key,
                            canPreventDefault: true,
                          });
                          if (!focused && !event.defaultPrevented)
                            props.navigation.navigate(route.name, route.params);
                        }}
                        onLongPress={() =>
                          props.navigation.emit({
                            type: 'tabLongPress',
                            target: route.key,
                          })
                        }
                        style={{
                          width: compactRail ? 44 : 48,
                          height: compactRail ? 44 : 48,
                          borderRadius: 14,
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: focused ? colors.raised : 'transparent',
                        }}
                      >
                        <Icon
                          name={route.name}
                          color={focused ? colors.accent : colors.muted}
                          size={24}
                        />
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            ) : (
              <BottomTabBar {...props} />
            )
          }
          safeAreaInsets={{ bottom: 0 }}
          screenOptions={({ route }) => ({
            headerShown: false,
            animation: reduced ? 'none' : 'fade',
            tabBarPosition: rail ? 'right' : 'bottom',
            tabBarVariant: rail ? 'material' : 'uikit',
            tabBarShowLabel: false,
            tabBarLabelPosition: 'below-icon',
            tabBarItemStyle: {
              padding: 0,
              margin: 0,
              justifyContent: 'center',
              alignItems: 'center',
            },
            tabBarButton: props => (
              <Pressable
                onPress={props.onPress}
                onLongPress={props.onLongPress}
                accessibilityRole="tab"
                accessibilityLabel={
                  props.accessibilityLabel ?? props['aria-label']
                }
                accessibilityState={{
                  selected: props['aria-selected'] === true,
                }}
                testID={props.testID}
                children={props.children}
                style={[
                  props.style,
                  {
                    padding: 0,
                    width: '100%',
                    alignItems: 'center',
                    justifyContent: 'center',
                  },
                ]}
              />
            ),
            tabBarIconStyle: { width: 42, height: 42, margin: 0 },
            tabBarActiveTintColor: colors.accent,
            tabBarInactiveTintColor: colors.muted,
            tabBarStyle: {
              position: rail ? 'relative' : 'absolute',
              backgroundColor: colors.panel,
              borderWidth: 1,
              borderTopWidth: 1,
              borderColor: colors.border,
              borderTopColor: colors.border,
              borderRadius: 22,
              height: rail ? undefined : 64,
              width: rail ? 72 : undefined,
              bottom: rail ? undefined : 20,
              start: rail
                ? undefined
                : Math.max(20, insets.left, (width - 620) / 2),
              end: rail
                ? undefined
                : Math.max(20, insets.right, (width - 620) / 2),
              marginRight: rail ? Math.max(12, insets.right) : 0,
              marginTop: rail ? insets.top + 12 : 0,
              marginBottom: rail ? 20 : 0,
              paddingTop: 0,
              paddingBottom: 0,
              paddingLeft: 0,
              paddingRight: 0,
              shadowColor: '#000000',
              shadowOffset: { width: 0, height: 6 },
              shadowOpacity: 0.3,
              shadowRadius: 12,
              elevation: 8,
            },
            tabBarAccessibilityLabel: route.name,
            tabBarIcon: ({ color, focused }) => (
              <View
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 14,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: focused ? colors.raised : 'transparent',
                }}
              >
                <Icon name={route.name} color={color} size={24} />
              </View>
            ),
            tabBarHideOnKeyboard: true,
          })}
        >
          <Tab.Screen name="Home" component={Home} />
          <Tab.Screen name="Events" component={Events} />
          <Tab.Screen name="Booking" component={BookingScreen} />
          <Tab.Screen name="Buffet" component={Buffet} />
          <Tab.Screen name="Finder" component={Finder} />
          <Tab.Screen name="Checklist" component={ChecklistScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </View>
  );
}
