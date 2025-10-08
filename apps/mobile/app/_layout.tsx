import { Stack } from "expo-router";
import { useFonts } from "../src/hooks/useFonts";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

// Prevenir que el splash screen se oculte automáticamente
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const fontsLoaded = useFonts();

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return <Stack />;
}
