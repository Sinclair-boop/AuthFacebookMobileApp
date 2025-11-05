import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { LanguageProvider } from "../src/context/LanguageContext";

export default function RootLayout() {
  return (
    <LanguageProvider>
        <StatusBar style="auto" />
        <Stack screenOptions={{ headerShown: true }} />
    </LanguageProvider>
  );
}
