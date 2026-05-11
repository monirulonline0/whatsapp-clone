import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function ListsScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconCircle}>
          <MaterialCommunityIcons
            name="playlist-plus"
            size={40}
            color="#00A884"
          />
        </View>
        <Text style={styles.title}>Create your first list</Text>
        <Text style={styles.desc}>
          Add people and groups to a list to easily find them in your chats.
        </Text>
        <Pressable style={styles.createBtn}>
          <Text style={styles.createBtnText}>Create list</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white", justifyContent: "center" },
  content: { alignItems: "center", padding: 30 },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#F0F2F5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  title: { fontSize: 20, fontWeight: "bold", color: "#111B21" },
  desc: {
    textAlign: "center",
    color: "#667781",
    marginTop: 10,
    lineHeight: 22,
  },
  createBtn: {
    backgroundColor: "#00A884",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
    marginTop: 30,
  },
  createBtnText: { color: "white", fontWeight: "bold" },
});
