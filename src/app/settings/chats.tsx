import React from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    View,
} from "react-native";

export default function ChatsScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Display</Text>
      <Pressable style={styles.item}>
        <Text style={styles.title}>Theme</Text>
        <Text style={styles.value}>System default</Text>
      </Pressable>
      <Pressable style={styles.item}>
        <Text style={styles.title}>Wallpaper</Text>
      </Pressable>

      <View style={styles.divider} />
      <Text style={styles.header}>Chat settings</Text>
      <View style={styles.switchRow}>
        <Text style={styles.title}>Enter is send</Text>
        <Switch value={false} />
      </View>
      <Pressable style={styles.item}>
        <Text style={styles.title}>Chat backup</Text>
      </Pressable>
      <Pressable style={styles.item}>
        <Text style={styles.title}>Chat history</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  header: { padding: 16, color: "#667781", fontSize: 13 },
  item: { padding: 16 },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    alignItems: "center",
  },
  title: { fontSize: 16, color: "#111B21" },
  value: { fontSize: 14, color: "#667781", marginTop: 2 },
  divider: { height: 0.5, backgroundColor: "#eee" },
});
