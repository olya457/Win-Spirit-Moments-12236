import { colors } from './src/theme/colors';
import React, { useState } from 'react';
import { MotionProvider } from './src/hooks/useMotion';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppStateProvider, useAppState } from './src/state/AppState';
import { AppNavigator } from './src/navigation/AppNavigator';
import { OnboardingScreen, SplashScreen } from './src/scailein/Tosu';
function Content() {
  const [loaded, setLoaded] = useState(false);
  const { ready, state } = useAppState();
  if (!loaded || !ready) return <SplashScreen onDone={() => setLoaded(true)} />;
  return state.onboarded ? <AppNavigator /> : <OnboardingScreen />;
}
export default function App() {
  return (
    <MotionProvider>
      <SafeAreaProvider>
        <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
        <AppStateProvider>
          <Content />
        </AppStateProvider>
      </SafeAreaProvider>
    </MotionProvider>
  );
}
