import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const AccountOption = ({ icon, title, subtitle }: any) => (
  <Pressable style={styles.optionRow}>
    <View style={styles.iconBox}>
      <MaterialCommunityIcons name={icon} size={24} color="#667781" />
    </View>
    <View style={styles.textBox}>
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  </Pressable>
);

export default function AccountScreen() {
  return (
    <ScrollView style={styles.container}>
      <AccountOption
        icon="shield-check-outline"
        title="Security notifications"
      />
      <AccountOption icon="email-outline" title="Email address" />
      <AccountOption
        icon="numeric-2-circle-outline"
        title="Two-step verification"
      />
      <AccountOption icon="phone-settings-outline" title="Change number" />
      <AccountOption
        icon="file-document-outline"
        title="Request account info"
      />
      <AccountOption icon="delete-outline" title="Delete account" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  optionRow: { flexDirection: "row", padding: 16, alignItems: "center" },
  iconBox: { width: 40, alignItems: "center" },
  textBox: { marginLeft: 15 },
  title: { fontSize: 16, color: "#111B21" },
  subtitle: { fontSize: 13, color: "#667781", marginTop: 2 },
});
