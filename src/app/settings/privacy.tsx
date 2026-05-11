import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const PrivacyItem = ({ title, value }: any) => (
  <Pressable style={styles.item}>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.value}>{value}</Text>
  </Pressable>
);

export default function PrivacyScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Who can see my personal info</Text>
      <PrivacyItem title="Last seen and online" value="Everyone" />
      <PrivacyItem title="Profile photo" value="Everyone" />
      <PrivacyItem title="About" value="Everyone" />
      <PrivacyItem title="Status" value="My contacts" />
      <View style={styles.divider} />
      <PrivacyItem title="Disappearing messages" value="Off" />
      <PrivacyItem title="Blocked contacts" value="0" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  header: { padding: 16, color: "#00A884", fontSize: 13, fontWeight: "500" },
  item: { padding: 16 },
  title: { fontSize: 16, color: "#111B21" },
  value: { fontSize: 14, color: "#667781", marginTop: 2 },
  divider: { height: 0.5, backgroundColor: "#eee", marginVertical: 5 },
});
