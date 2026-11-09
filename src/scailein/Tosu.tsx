import React, { useEffect, useRef, useState } from 'react';
import { Reveal } from '../components/Motion';
import { windowLayout } from '../utils/layout';
import {
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { WebView } from 'react-native-webview';
import { Button, colors, s } from '../components/ui';
import { useAppState } from '../state/AppState';
const animation = `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;background:transparent;height:100%;overflow:hidden}body{display:flex;align-items:center;justify-content:center}.loader{position:relative;width:34px;height:34px;animation:spin 1s linear infinite}.loader i{position:absolute;left:14px;top:0;width:8px;height:8px;border-radius:50%;background:#f5cce9;transform-origin:4px 17px}.loader i:nth-child(2){transform:rotate(90deg);opacity:.8}.loader i:nth-child(3){transform:rotate(180deg);opacity:.5}.loader i:nth-child(4){transform:rotate(270deg);opacity:.2}@keyframes spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.loader{animation:none}}</style></head><body><div class="loader"><i></i><i></i><i></i><i></i></div><script>setTimeout(function(){window.ReactNativeWebView.postMessage('finished')},4000)</script></body></html>`;
export function SplashScreen({ onDone }: { onDone: () => void }) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const finished = useRef(false);
  const finish = () => {
    if (!finished.current) {
      finished.current = true;
      onDone();
    }
  };
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  return (
    <ImageBackground
      source={require('../assets/splash-venue.png')}
      style={s.screen}
    >
      <View
        style={[StyleSheet.absoluteFill, { backgroundColor: '#08051144' }]}
      />
      <Reveal
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: insets.top,
          paddingBottom: insets.bottom + 70,
          paddingHorizontal: Math.max(insets.left, insets.right) + 16,
          flexDirection: height < 480 ? 'row' : 'column',
          gap: 12,
        }}
      >
        <Image
          source={require('../assets/win-spirit-logo.png')}
          resizeMode="contain"
          style={{
            width: Math.min(width * (height < 480 ? 0.3 : 0.7), 290),
            height: Math.min(height * 0.34, 300),
          }}
        />
        <View style={{ alignItems: 'center', flexShrink: 1 }}>
          <Text
            style={{
              fontSize: height < 480 ? 30 : 42,
              color: colors.pink,
              letterSpacing: -2,
            }}
          >
            <Text style={{ fontWeight: '700', color: colors.purple }}>Win</Text>{' '}
            Spirit
          </Text>
          <Text
            style={{
              color: 'white',
              letterSpacing: 8,
              fontSize: 13,
              marginTop: 14,
            }}
          >
            MOMENTS
          </Text>
        </View>
      </Reveal>
      <View
        style={{
          position: 'absolute',
          bottom: insets.bottom + 12,
          left: 0,
          right: 0,
          height: 55,
        }}
      >
        <WebView
          originWhitelist={['*']}
          source={{ html: animation }}
          scrollEnabled={false}
          onMessage={event => {
            if (event.nativeEvent.data === 'finished') finish();
          }}
          onLoadEnd={() => {
            if (!timer.current) timer.current = setTimeout(finish, 4200);
          }}
          onError={() => {
            if (!timer.current) timer.current = setTimeout(finish, 4000);
          }}
          style={{ backgroundColor: 'transparent' }}
          androidLayerType="software"
        />
      </View>
    </ImageBackground>
  );
}
const slides = [
  {
    image: require('../assets/onboarding-live-music.png'),
    title: 'Find Your Next Moment',
    body: 'Explore events at Win Spirit, check today’s schedule, and find something to look forward to.',
  },
  {
    image: require('../assets/onboarding-audience.png'),
    title: 'Choose Your Seat',
    body: 'Pick an event date, explore available seats, and reserve your place in the hall.',
  },
  {
    image: require('../assets/onboarding-buffet.png'),
    title: 'Snacks, Drinks, Sorted',
    body: 'Browse the buffet, build your order, and enter your seat number before saving it.',
  },
  {
    image: require('../assets/onboarding-venue.png'),
    title: 'Make It Your Kind of Night',
    body: 'Find an event that matches your mood and get ready with your personal checklist.',
  },
];
export function OnboardingScreen() {
  const [index, setIndex] = useState(0);
  const [saving, setSaving] = useState(false);
  const { update } = useAppState();
  const { width, height } = useWindowDimensions();
  const { padding } = windowLayout(width, height);
  const slide = slides[index];
  const finish = async () => {
    if (saving) return;
    setSaving(true);
    await update(v => ({ ...v, onboarded: true }));
    setSaving(false);
  };
  return (
    <Reveal revision={index} style={s.screen}>
      <ImageBackground source={slide.image} style={s.screen}>
        <LinearGradient
          colors={['#08050d10', '#0b091000', '#0b0910ef']}
          locations={[0, 0.35, 1]}
          style={StyleSheet.absoluteFill}
        />
        <SafeAreaView style={{ flex: 1 }}>
          <View style={[s.between, { paddingHorizontal: 24, minHeight: 48 }]}>
            {index > 0 ? (
              <Pressable
                onPress={() => setIndex(index - 1)}
                style={{ paddingVertical: 12 }}
              >
                <Text style={s.text}>‹ Back</Text>
              </Pressable>
            ) : (
              <View />
            )}
            {index < 3 && (
              <Pressable
                onPress={finish}
                disabled={saving}
                style={{ paddingVertical: 12 }}
              >
                <Text style={s.muted}>Skip</Text>
              </Pressable>
            )}
          </View>
          <ScrollView
            style={{ flex: 1 }}
            contentInsetAdjustmentBehavior="never"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              flexGrow: 1,
              justifyContent: 'flex-end',
              padding,
              paddingTop: Math.max(24, height * 0.2),
            }}
          >
            <View
              style={{
                gap: 16,
                maxWidth: 600,
                width: '100%',
                alignSelf: 'center',
              }}
            >
              <Text style={s.title}>{slide.title}</Text>
              <Text style={[s.body, { color: '#e1d9e9' }]}>{slide.body}</Text>
            </View>
          </ScrollView>
          <View
            style={{
              width: '100%',
              maxWidth: 640,
              alignSelf: 'center',
              paddingHorizontal: padding,
              paddingTop: 8,
              paddingBottom: Math.max(padding, 20),
              gap: 12,
              flexShrink: 0,
            }}
          >
            <View style={[s.row, { gap: 8, marginVertical: 8 }]}>
              {slides.map((_, i) => (
                <View
                  key={i}
                  style={{
                    height: 4,
                    flex: 1,
                    borderRadius: 4,
                    backgroundColor:
                      i === index ? colors.purple : colors.border,
                  }}
                />
              ))}
            </View>
            <Button
              title={index === 3 ? 'Get Started' : 'Next'}
              disabled={saving}
              onPress={() => (index === 3 ? finish() : setIndex(index + 1))}
            />
          </View>
        </SafeAreaView>
      </ImageBackground>
    </Reveal>
  );
}
