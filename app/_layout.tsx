import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Animated, { FadeOut, useSharedValue, withRepeat, withTiming, useAnimatedStyle } from 'react-native-reanimated';
import { useFonts, Manrope_400Regular, Manrope_500Medium, Manrope_600SemiBold, Manrope_700Bold, Manrope_800ExtraBold } from '@expo-google-fonts/manrope';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState, useCallback } from 'react';
import { View, Image, StyleSheet, Text } from 'react-native';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { UnitProvider } from '@/context/UnitContext';
import { ActivityProvider } from '@/context/ActivityContext';
import { ProProvider } from '@/context/ProContext';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [appReady, setAppReady] = useState(false);
  const [splashAnimationFinished, setSplashAnimationFinished] = useState(false);

  // Animation values for pulsate
  const sv = useSharedValue(0.8);

  useEffect(() => {
    // Pulse animation: Scale from 0.8 to 1 and back
    sv.value = withRepeat(withTiming(1, { duration: 1000 }), -1, true);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: sv.value }],
  }));

  // Magnifier effect - create animated styles for each letter
  const letters = 'Voiding'.split('');
  const letterAnimations = letters.map((_, index) =>
    useAnimatedStyle(() => {
      const progress = (sv.value - 0.8) / 0.2; // Normalize 0.8-1.0 to 0-1
      const offset = index / letters.length;
      const phase = (progress + offset) % 1;
      const scale = 1 + Math.sin(phase * Math.PI * 2) * 0.3; // Scale between 1.0 and 1.3

      return {
        transform: [{ scale }]
      };
    })
  );

  const [loaded] = useFonts({
    Manrope_400Regular,
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
    Manrope_800ExtraBold,
  });

  useEffect(() => {
    if (loaded) {
      // Small delay to ensure layout is ready before hiding native splash
      setAppReady(true);
    }
  }, [loaded]);

  const onLayoutRootView = useCallback(async () => {
    if (appReady) {
      // Hide the native splash screen immediately
      await SplashScreen.hideAsync();

      // Trigger the fade out animation
      setTimeout(() => {
        setSplashAnimationFinished(true);
      }, 500); // Show logo for at least 500ms before fading out
    }
  }, [appReady]);

  if (!loaded || !appReady) {
    return null;
  }

  return (
    <UnitProvider>
      <ActivityProvider>
        <ProProvider>
          <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
            {/* Main App Content */}
            <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
              <Stack>
                <Stack.Screen name="index" options={{ headerShown: false }} />
                <Stack.Screen name="onboarding" options={{ headerShown: false }} />
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen
                  name="modal"
                  options={{
                    presentation: 'modal',
                    headerShown: false,
                  }}
                />
                <Stack.Screen name="activity-log" options={{ headerShown: false }} />
                <Stack.Screen name="notification-settings" options={{ headerShown: false }} />
                <Stack.Screen
                  name="paywall"
                  options={{
                    presentation: 'modal',
                    headerShown: false,
                    gestureEnabled: true,
                  }}
                />
              </Stack>
              <StatusBar style="auto" />
            </View>
          </ThemeProvider>

          {/* Custom Splash Screen Overlay - Outside ThemeProvider to be absolute top */}
          {!splashAnimationFinished && (
            <Animated.View
              pointerEvents="none"
              exiting={FadeOut.duration(800)}
              style={[
                styles.splashContainer,
                { backgroundColor: '#eebd2b' } // Force yellow primary
              ]}
            >
              <View style={styles.logoContainer}>
                <Image
                  source={require('../assets/images/splash-logo.png')}
                  style={styles.splashImage}
                  resizeMode="contain"
                />
                <View style={styles.textContainer}>
                  {letters.map((letter, index) => (
                    <Animated.Text
                      key={index}
                      style={[styles.splashText, letterAnimations[index]]}
                    >
                      {letter}
                    </Animated.Text>
                  ))}
                </View>
                <Text style={styles.splashSubtitle}>Bladder Diary</Text>
              </View>
            </Animated.View>
          )}
        </ProProvider>
      </ActivityProvider>
    </UnitProvider>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 99999,
  },
  logoContainer: {
    alignItems: 'center',
    gap: 20,
  },
  splashImage: {
    width: 180,
    height: 180,
  },
  textContainer: {
    flexDirection: 'row',
  },
  splashText: {
    color: '#ffffff',
    fontSize: 36,
    fontFamily: 'Georgia',
    fontWeight: '400',
    letterSpacing: 1
  },
  splashSubtitle: {
    color: '#ffffff',
    fontSize: 14,
    fontFamily: 'Georgia',
    fontWeight: '300',
    letterSpacing: 3,
    opacity: 0.8,
    marginTop: 8,
    textTransform: 'uppercase'
  }
});
