import React from "react";
import { StyleSheet, Text, View } from "react-native";
import MainHeader from "../../../components/navigation/MainHeader";

export default function CommunitiesScreen() {
  return (
    <View style={styles.container}>
      <MainHeader />
      <View style={styles.content}>
        <Text style={styles.title}>Stay connected with communities</Text>
        <Text style={styles.subtitle}>
          Communities bring members together in topic-based groups.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },
  title: { fontSize: 22, fontWeight: "bold", textAlign: "center" },
  subtitle: { color: "gray", textAlign: "center", marginTop: 10 },
});
