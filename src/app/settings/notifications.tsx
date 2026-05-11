import React from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    View,
} from "react-native";

const NotificationRow = ({ title, subtitle, hasSwitch = true }: any) => (
  <View style={styles.row}>
    <View style={{ flex: 1 }}>
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
    {hasSwitch && (
      <Switch value={true} trackColor={{ false: "#767577", true: "#00A884" }} />
    )}
  </View>
);

export default function NotificationsScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.sectionHeader}>Messages</Text>
      <NotificationRow
        title="Conversation tones"
        subtitle="Play sounds for incoming and outgoing messages."
      />
      <Pressable style={styles.clickableRow}>
        <Text style={styles.title}>Notification tone</Text>
        <Text style={styles.subtitle}>Default (Ding.ogg)</Text>
      </Pressable>

      <View style={styles.divider} />

      <Text style={styles.sectionHeader}>Groups</Text>
      <NotificationRow
        title="High priority notifications"
        subtitle="Show previews of notifications at the top of the screen."
      />

      <View style={styles.divider} />

      <Text style={styles.sectionHeader}>Calls</Text>
      <Pressable style={styles.clickableRow}>
        <Text style={styles.title}>Ringtone</Text>
        <Text style={styles.subtitle}>Default (Over the Horizon)</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  sectionHeader: {
    padding: 16,
    color: "#667781",
    fontSize: 13,
    fontWeight: "500",
  },
  row: { flexDirection: "row", padding: 16, alignItems: "center" },
  clickableRow: { padding: 16 },
  title: { fontSize: 16, color: "#111B21" },
  subtitle: { fontSize: 14, color: "#667781", marginTop: 2 },
  divider: { height: 0.5, backgroundColor: "#F0F2F5" },
});
