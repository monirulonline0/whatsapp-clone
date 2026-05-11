import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const statuses = [
  "Available",
  "Busy",
  "At school",
  "At the movies",
  "At work",
  "Battery about to die",
  "Can't talk, WhatsApp only",
  "In a meeting",
  "At the gym",
  "Sleeping",
  "Urgent calls only",
];

export default function EditAbout() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const currentAbout = params.currentAbout || "Available";

  const handleStatusSelect = (status: string) => {
    // Replace use korle data profile screen e pass hobe
    router.replace({
      pathname: "/settings/profile",
      params: { newAbout: status },
    });
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.sectionHeader}>Currently set to</Text>
      <View style={styles.currentBox}>
        <Text style={styles.statusTextPrimary}>{currentAbout}</Text>
      </View>

      <Text style={styles.sectionHeader}>Select your about</Text>
      {statuses.map((status, index) => (
        <Pressable
          key={index}
          style={styles.statusItem}
          onPress={() => handleStatusSelect(status)}
        >
          <Text
            style={[
              styles.statusText,
              currentAbout === status && styles.selectedText,
            ]}
          >
            {status}
          </Text>
          {currentAbout === status && (
            <Ionicons name="checkmark" size={22} color="#00A884" />
          )}
        </Pressable>
      ))}
      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  sectionHeader: {
    padding: 16,
    paddingTop: 20,
    color: "#667781",
    fontSize: 14,
    fontWeight: "500",
  },
  currentBox: {
    padding: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: "#F0F2F5",
  },
  statusItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: "#F0F2F5",
  },
  statusTextPrimary: { fontSize: 16, color: "#111B21" },
  statusText: { fontSize: 16, color: "#111B21" },
  selectedText: { color: "#00A884", fontWeight: "500" },
});
