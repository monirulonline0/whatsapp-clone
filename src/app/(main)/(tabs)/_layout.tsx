import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { Tabs } from "expo-router";
import { Platform, StyleSheet } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#00A884", // WhatsApp Green
        tabBarInactiveTintColor: "#667781",
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "500",
          marginBottom: Platform.OS === "ios" ? 0 : 10,
        },
        tabBarStyle: styles.tabBar,
        tabBarBackground: () => (
          <BlurView
            intensity={80}
            tint="light"
            style={StyleSheet.absoluteFill}
          />
        ),
      }}
    >
      {/* 1. Chats Tab (Main Page) */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Chats",
          tabBarIcon: ({ color, focused }) => (
            <MaterialCommunityIcons
              name={focused ? "message-text" : "message-text-outline"}
              size={26}
              color={color}
            />
          ),
        }}
      />

      {/* 2. Updates Tab (Status) */}
      <Tabs.Screen
        name="updates"
        options={{
          title: "Updates",
          tabBarIcon: ({ color, focused }) => (
            <MaterialCommunityIcons
              name={focused ? "circle-slice-8" : "circle-outline"}
              size={26}
              color={color}
            />
          ),
        }}
      />

      {/* 3. Communities Tab */}
      <Tabs.Screen
        name="communities"
        options={{
          title: "Communities",
          tabBarIcon: ({ color, focused }) => (
            <MaterialCommunityIcons
              name={focused ? "account-group" : "account-group-outline"}
              size={26}
              color={color}
            />
          ),
        }}
      />

      {/* 4. Calls Tab */}
      <Tabs.Screen
        name="calls"
        options={{
          title: "Calls",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "call" : "call-outline"}
              size={24}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute", // Blur effect er jonno absolute dorkar
    height: Platform.OS === "ios" ? 90 : 70,
    backgroundColor:
      Platform.OS === "ios" ? "transparent" : "rgba(255, 255, 255, 0.95)",
    elevation: 0,
    borderTopWidth: 0,
    paddingBottom: Platform.OS === "ios" ? 30 : 0,
  },
});
