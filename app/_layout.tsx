import FontAwesome from '@expo/vector-icons/FontAwesome';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { useColorScheme } from '@/components/useColorScheme';
import { useAppStore } from '@/src/stores/appStore';

export { ErrorBoundary } from 'expo-router';

export const unstable_settings = {
  initialRouteName: 'index',
};

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    ...FontAwesome.font,
  });

  const { setInitialized } = useAppStore();

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      setInitialized(true);
      SplashScreen.hideAsync();
    }
  }, [loaded, setInitialized]);

  if (!loaded) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen
            name="index"
            options={{
              headerTitle: 'Accessible Navigation',
              headerShown: true,
            }}
          />
          <Stack.Screen
            name="routes"
            options={{
              headerTitle: 'Routes',
              headerShown: true,
            }}
          />
          <Stack.Screen
            name="detection"
            options={{
              headerTitle: 'Detection Debug',
              headerShown: true,
            }}
          />
          <Stack.Screen
            name="settings"
            options={{
              headerTitle: 'Settings',
              headerShown: true,
            }}
          />
          <Stack.Screen
            name="emergency"
            options={{
              headerTitle: 'Emergency',
              headerShown: false,
              presentation: 'fullScreenModal',
            }}
          />
          <Stack.Screen
            name="pocketmode"
            options={{
              headerTitle: 'Pocket Mode',
              headerShown: false,
              presentation: 'fullScreenModal',
            }}
          />
        </Stack>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
