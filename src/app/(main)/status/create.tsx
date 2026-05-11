import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import React, { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

const COLORS = ["#7E57C2", "#FF7043", "#26A69A", "#EC407A", "#42A5F5"];

export default function CreateStatusScreen() {
  const router = useRouter();
  const [text, setText] = useState("");
  const [bgColor, setBgColor] = useState(COLORS[0]);

  const changeBg = () => {
    const currentIndex = COLORS.indexOf(bgColor);
    const nextIndex = (currentIndex + 1) % COLORS.length;
    setBgColor(COLORS[nextIndex]);
  };

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Top Controls */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="close" size={30} color="white" />
        </Pressable>
        <View style={styles.topIcons}>
          <MaterialCommunityIcons
            name="emoticon-happy-outline"
            size={26}
            color="white"
            style={styles.icon}
          />
          <MaterialCommunityIcons
            name="format-text"
            size={26}
            color="white"
            style={styles.icon}
          />
          <MaterialCommunityIcons
            name="palette"
            size={26}
            color="white"
            onPress={changeBg}
          />
        </View>
      </View>

      <TextInput
        multiline
        placeholder="Type a status"
        placeholderTextColor="rgba(255,255,255,0.5)"
        style={styles.input}
        value={text}
        onChangeText={setText}
        autoFocus
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={styles.footer}>
          <View style={styles.statusLabel}>
            <Text style={{ color: "white", fontWeight: "600" }}>
              Status (Contacts)
            </Text>
          </View>
          <Pressable
            style={styles.sendButton}
            onPress={() => console.log("Status Sent:", text)}
          >
            <Ionicons name="send" size={24} color="white" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
    paddingTop: 50,
  },
  topIcons: { flexDirection: "row" },
  icon: { marginRight: 20 },
  input: {
    flex: 1,
    color: "white",
    fontSize: 40,
    textAlign: "center",
    paddingHorizontal: 20,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
  },
  statusLabel: {
    backgroundColor: "rgba(0,0,0,0.2)",
    padding: 10,
    borderRadius: 20,
  },
  sendButton: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    backgroundColor: "#00A884",
    justifyContent: "center",
    alignItems: "center",
  },
});
