import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";

const HelpOption = ({ icon, title }: any) => (
  <Pressable style={styles.row}>
    <MaterialCommunityIcons name={icon} size={24} color="#667781" />
    <Text style={styles.title}>{title}</Text>
  </Pressable>
);

export default function HelpScreen() {
  return (
    <ScrollView style={styles.container}>
      <HelpOption icon="help-circle-outline" title="Help Center" />
      <HelpOption icon="account-group-outline" title="Contact us" />
      <HelpOption
        icon="file-document-outline"
        title="Terms and Privacy Policy"
      />
      <HelpOption icon="information-outline" title="App info" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  row: { flexDirection: "row", padding: 16, alignItems: "center" },
  title: { fontSize: 16, color: "#111B21", marginLeft: 20 },
});
