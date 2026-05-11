import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Switch, Text, View } from "react-native";

export default function AppUpdatesScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MaterialCommunityIcons name="update" size={50} color="#00A884" />
        <Text style={styles.versionTitle}>WhatsApp is up to date</Text>
        <Text style={styles.versionNumber}>Version 2.26.11.20</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.settingRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Auto-update WhatsApp</Text>
          <Text style={styles.subtitle}>
            Automatically update WhatsApp when a new version is available over
            Wi-Fi.
          </Text>
        </View>
        <Switch
          value={true}
          trackColor={{ false: "#767577", true: "#00A884" }}
        />
      </View>

      <Pressable style={styles.checkBtn}>
        <Text style={styles.checkBtnText}>Check for update</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  header: { alignItems: "center", paddingVertical: 40 },
  versionTitle: {
    fontSize: 18,
    fontWeight: "500",
    color: "#111B21",
    marginTop: 15,
  },
  versionNumber: { color: "#667781", marginTop: 5 },
  divider: { height: 1, backgroundColor: "#F0F2F5", marginHorizontal: 20 },
  settingRow: { flexDirection: "row", padding: 25, alignItems: "center" },
  title: { fontSize: 16, color: "#111B21" },
  subtitle: { fontSize: 14, color: "#667781", marginTop: 4, lineHeight: 20 },
  checkBtn: {
    margin: 25,
    borderWidth: 1,
    borderColor: "#00A884",
    padding: 12,
    borderRadius: 25,
    alignItems: "center",
  },
  checkBtnText: { color: "#00A884", fontWeight: "bold" },
});
