/**
 * Root application layout.
 *
 * Loads application fonts, controls SplashScreen visibility, and renders the
 * top-level Expo Router stack.
 */

import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import {
  RobotoCondensed_700Bold,
  RobotoCondensed_700Bold_Italic,
} from "@expo-google-fonts/roboto-condensed";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";

import { colors } from "@/constants/theme";
import { AuthProvider } from "@/contexts/auth-context";

SplashScreen.preventAutoHideAsync();

/**
 * Initializes global resources before rendering the navigation stack.
 */
export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    RobotoCondensed_700Bold,
    RobotoCondensed_700Bold_Italic,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.brand.primary },
          }}
        />
      </AuthProvider>
    </QueryClientProvider>
  );
}
