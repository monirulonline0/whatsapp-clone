import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function BroadcastsScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.infoBox}>
        <MaterialCommunityIcons
          name="bullhorn-variant-outline"
          size={30}
          color="#667781"
        />
        <Text style={styles.infoText}>
          Broadcast lists let you send messages to multiple contacts at once.
        </Text>
      </View>
      <View style={styles.emptyContent}>
        <Text style={styles.emptyText}>No broadcast lists yet.</Text>
      </View>
      <Pressable style={styles.fab}>
        <MaterialCommunityIcons name="plus" size={28} color="white" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  infoBox: {
    flexDirection: "row",
    padding: 20,
    backgroundColor: "#F0F2F5",
    alignItems: "center",
    margin: 15,
    borderRadius: 10,
  },
  infoText: { flex: 1, marginLeft: 15, color: "#667781", fontSize: 13 },
  emptyContent: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { color: "#667781", fontSize: 16 },
  fab: {
    position: "absolute",
    bottom: 30,
    right: 30,
    backgroundColor: "#00A884",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },
});
