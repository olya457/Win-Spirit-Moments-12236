import React from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';
import { useReducedMotion } from '../hooks/useMotion';
import { windowLayout } from '../utils/layout';
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, Icon } from '../components/ui';
import { HomeScreen } from '../screens/HomeScreen';
import { EventScreen, EventsScreen } from '../screens/EventsScreen';
import { BookingScreen } from '../screens/BookingScreen';
import { BuffetScreen, CartScreen, OrderScreen } from '../screens/BuffetScreen';
import { FinderScreen, QuizScreen } from '../screens/FinderScreen';
import { ChecklistScreen } from '../screens/ChecklistScreen';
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
  const reduced = useReducedMotion();
  return (
    <NavigationContainer
      theme={{
        ...DarkTheme,
        colors: {
          ...DarkTheme.colors,
          primary: colors.purple,
          background: colors.bg,
          card: colors.panel,
          text: colors.text,
          border: colors.border,
        },
      }}
    >
      <Tab.Navigator
        safeAreaInsets={{ bottom: 0 }}
        screenOptions={({ route }) => ({
          headerShown: false,
          animation: reduced ? 'none' : 'fade',
          tabBarPosition: rail ? 'right' : 'bottom',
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
              accessibilityState={{ selected: props['aria-selected'] === true }}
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
          tabBarActiveTintColor: colors.purple,
          tabBarInactiveTintColor: colors.muted,
          tabBarStyle: {
            position: rail ? 'relative' : 'absolute',
            backgroundColor: colors.panel,
            borderWidth: 1,
            borderTopWidth: 1,
            borderColor: '#4c3b63',
            borderTopColor: '#4c3b63',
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
                backgroundColor: focused ? '#302042' : 'transparent',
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
  );
}
