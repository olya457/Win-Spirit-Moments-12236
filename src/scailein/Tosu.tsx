import React, { useEffect, useRef, useState } from 'react';
import { Reveal } from '../components/Motion';
import { windowLayout } from '../utils/layout';
import {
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
const animation = `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;background:transparent;height:100%;overflow:hidden}body{display:flex;align-items:center;justify-content:center}.loader{position:relative;width:34px;height:34px;animation:spin 1s linear infinite}.loader i{position:absolute;left:14px;top:0;width:8px;height:8px;border-radius:50%;background:${colors.gold};transform-origin:4px 17px}.loader i:nth-child(2){transform:rotate(90deg);opacity:.8}.loader i:nth-child(3){transform:rotate(180deg);opacity:.5}.loader i:nth-child(4){transform:rotate(270deg);opacity:.2}@keyframes spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.loader{animation:none}}</style></head><body><div class="loader"><i></i><i></i><i></i><i></i></div><script>setTimeout(function(){window.ReactNativeWebView.postMessage('finished')},4000)</script></body></html>`;
export function SplashScreen({ onDone }: { onDone: () => void }) {
  const { height } = useWindowDimensions();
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
      source={require('../iomhanna/eventful-moments-splash.png')}
      style={s.screen}
    >
      <LinearGradient
        colors={['#071f1810', '#071f1840', '#071f18f5']}
        locations={[0, 0.4, 1]}
        style={StyleSheet.absoluteFill}
      />
      <Reveal
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'flex-end',
          paddingTop: insets.top,
          paddingBottom: insets.bottom + 70,
          paddingHorizontal: Math.max(insets.left, insets.right) + 16,
          gap: 12,
        }}
      >
        <View style={{ alignItems: 'center', flexShrink: 1 }}>
          <Text
            style={{
              fontSize: height < 480 ? 30 : 42,
              color: colors.gold,
              letterSpacing: -1,
              fontWeight: '700',
              textAlign: 'center',
            }}
          >
            Eventful
          </Text>
          <Text
            style={{
              color: colors.text,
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
    image: require('../iomhanna/tosu-ceol-beo.png'),
    title: 'Find Your Next Moment',
    body: 'Explore events at Eventful Moments, check today’s schedule, and find something to look forward to.',
  },
  {
    image: require('../iomhanna/tosu-lucht-eisteachta.png'),
    title: 'Choose Your Seat',
    body: 'Pick an event date, explore available seats, and reserve your place in the hall.',
  },
  {
    image: require('../iomhanna/tosu-bufa.png'),
    title: 'Snacks, Drinks, Sorted',
    body: 'Browse the buffet, build your order, and enter your seat number before saving it.',
  },
  {
    image: require('../iomhanna/tosu-ionad.png'),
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
          colors={['#071f1810', '#071f1840', '#071f18fa']}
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
              <Text style={[s.body, { color: colors.text }]}>{slide.body}</Text>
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
                      i === index ? colors.accent : colors.border,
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
