import { useEffect, useState } from "react";
import * as Font from "expo-font";

export const useFonts = () => {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    async function loadFonts() {
      try {
        await Font.loadAsync({
          Gravity: require("@repo/ui/assets/fonts/Gravity-Regular.woff2"),
          "Gravity-Bold": require("@repo/ui/assets/fonts/Gravity-Bold.woff2"),
          "Gravity-Light": require("@repo/ui/assets/fonts/Gravity-Light.woff2"),
        });
        setFontsLoaded(true);
      } catch (error) {
        console.error("Error loading fonts:", error);
      }
    }

    loadFonts();
  }, []);

  return fontsLoaded;
};
