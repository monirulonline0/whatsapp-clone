import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Links() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Social links</Text>
      <TouchableOpacity style={styles.addBtn}>
        <MaterialCommunityIcons name="plus" size={24} color="#00A884" />
        <Text style={styles.addText}>Add Facebook or Instagram</Text>
      </TouchableOpacity>
      <Text style={styles.hint}>
        Linked accounts will be shown on your WhatsApp profile.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white", padding: 20 },
  header: { fontSize: 16, fontWeight: "bold", marginBottom: 20 },
  addBtn: { flexDirection: "row", alignItems: "center", paddingVertical: 15 },
  addText: { color: "#00A884", fontSize: 16, marginLeft: 15 },
  hint: { color: "#667781", fontSize: 13, marginTop: 10 },
});
