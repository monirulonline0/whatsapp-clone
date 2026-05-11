import { Stack } from "expo-router";

export default function MainLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* (tabs) group-ke call korbe main entry point hishebe */}
      <Stack.Screen name="(tabs)" />

      {/* Baki screen gulo tabs er baire */}
      <Stack.Screen
        name="chats/[id]"
        options={{ headerShown: true, title: "" }}
      />
      <Stack.Screen name="settings" options={{ headerShown: false }} />
    </Stack>
  );
}
