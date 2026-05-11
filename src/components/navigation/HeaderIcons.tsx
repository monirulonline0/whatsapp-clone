import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";

const HeaderIcons = () => {
  const [menuVisible, setMenuVisible] = useState(false);
  const router = useRouter();

  const menuOptions = [
    {
      label: "New group",
      onPress: () => {
        setMenuVisible(false);
        console.log("New Group");
      },
    },
    {
      label: "New broadcast",
      onPress: () => {
        setMenuVisible(false);
        console.log("New Broadcast");
      },
    },
    {
      label: "Linked devices",
      onPress: () => {
        setMenuVisible(false);
        console.log("Linked Devices");
      },
    },
    {
      label: "Starred messages",
      onPress: () => {
        setMenuVisible(false);
        console.log("Starred");
      },
    },
    {
      label: "Read all",
      onPress: () => {
        setMenuVisible(false);
        console.log("Read All");
      },
    },
    {
      label: "Settings",
      onPress: () => {
        setMenuVisible(false);
        router.push("/settings");
      },
    },
  ];

  return (
    <View style={styles.container}>
      {/* Camera Icon */}
      <Pressable
        style={styles.iconButton}
        onPress={() => router.push("/camera")}
      >
        <MaterialCommunityIcons name="camera-outline" size={24} color="black" />
      </Pressable>

      {/* 3-Dot Icon */}
      <Pressable style={styles.iconButton} onPress={() => setMenuVisible(true)}>
        <MaterialCommunityIcons name="dots-vertical" size={24} color="black" />
      </Pressable>

      {/* WhatsApp Style Dropdown Menu */}
      <Modal
        visible={menuVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setMenuVisible(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.menuContainer}>
              {menuOptions.map((option, index) => (
                <Pressable
                  key={index}
                  style={styles.menuItem}
                  onPress={option.onPress}
                >
                  <Text style={styles.menuText}>{option.label}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
};

export default HeaderIcons;

const styles = StyleSheet.create({
  container: { flexDirection: "row", alignItems: "center" },
  iconButton: { marginLeft: 20 },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "transparent",
  },
  menuContainer: {
    position: "absolute",
    top: 50, // Screen-er top position (adjust kora jabe)
    right: 10,
    backgroundColor: "white",
    borderRadius: 12,
    paddingVertical: 10,
    width: 200,
    // Android Shadow
    elevation: 8,
    // iOS Shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  menuItem: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  menuText: {
    fontSize: 16,
    color: "#111B21",
  },
});
