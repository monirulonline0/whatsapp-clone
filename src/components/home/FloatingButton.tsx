import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router"; // Navigation er jonno dorkar
import React from "react";
import { Platform, Pressable, StyleSheet, View } from "react-native";

export default function FloatingButton() {
  const router = useRouter();

  const handleNewChat = () => {
    // WhatsApp-e eita contact list open kore
    // Tomar jodi contact screen thake, tobe niche path-ta boshao
    router.push("/(main)/contacts");
  };

  const handleNewStatus = () => {
    // Status likhar screen-e niye jabe
    router.push("/(main)/status/create");
  };

  return (
    <View style={styles.fabContainer}>
      {/* Pencil Icon: New Status Screen */}
      <Pressable
        style={({ pressed }) => [styles.smallFab, pressed && { opacity: 0.7 }]}
        onPress={handleNewStatus}
      >
        <MaterialCommunityIcons name="pencil" size={22} color="#54656f" />
      </Pressable>

      {/* Main Button: New Chat Screen */}
      <Pressable
        style={({ pressed }) => [styles.mainFab, pressed && { opacity: 0.8 }]}
        onPress={handleNewChat}
      >
        <MaterialCommunityIcons name="message-plus" size={26} color="white" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  fabContainer: {
    position: "absolute",
    bottom: Platform.OS === "ios" ? 110 : 90,
    right: 16,
    alignItems: "center",
  },
  smallFab: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: "#F0F2F5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  mainFab: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#00A884",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
});
