import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function StorageScreen() {
  return (
    <ScrollView style={styles.container}>
      <Pressable style={styles.row}>
        <MaterialCommunityIcons
          name="folder-outline"
          size={24}
          color="#667781"
        />
        <View style={styles.textContainer}>
          <Text style={styles.title}>Manage storage</Text>
          <Text style={styles.subtitle}>1.2 GB used</Text>
        </View>
      </Pressable>

      <View style={styles.divider} />

      <Text style={styles.sectionHeader}>Media auto-download</Text>
      <Pressable style={styles.item}>
        <Text style={styles.title}>When using mobile data</Text>
        <Text style={styles.subtitle}>Photos</Text>
      </Pressable>
      <Pressable style={styles.item}>
        <Text style={styles.title}>When connected on Wi-Fi</Text>
        <Text style={styles.subtitle}>All media</Text>
      </Pressable>

      <View style={styles.divider} />

      <Pressable style={styles.row}>
        <MaterialCommunityIcons name="chart-donut" size={24} color="#667781" />
        <View style={styles.textContainer}>
          <Text style={styles.title}>Network usage</Text>
          <Text style={styles.subtitle}>2.4 GB sent • 5.1 GB received</Text>
        </View>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  sectionHeader: { padding: 16, color: "#667781", fontSize: 13 },
  row: { flexDirection: "row", padding: 16, alignItems: "center" },
  item: { padding: 16 },
  textContainer: { marginLeft: 20 },
  title: { fontSize: 16, color: "#111B21" },
  subtitle: { fontSize: 14, color: "#667781", marginTop: 2 },
  divider: { height: 0.5, backgroundColor: "#F0F2F5" },
});
