import Avatar from "@/src/components/shared/Avatar";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const SettingItem = ({ icon, name, title, subtitle, onPress }: any) => (
  <Pressable style={styles.itemRow} onPress={onPress}>
    <View style={styles.iconBox}>
      {icon ? (
        <Ionicons name={icon} size={22} color="#667781" />
      ) : (
        <MaterialCommunityIcons name={name} size={22} color="#667781" />
      )}
    </View>
    <View style={styles.textBox}>
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  </Pressable>
);

export default function SettingsScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      {/* Profile Section */}
      <Pressable
        style={styles.profileHeader}
        onPress={() => router.push("/settings/profile")}
      >
        <Avatar uri="https://via.placeholder.com/150" size={65} />
        <View style={styles.profileInfo}>
          <Text style={styles.userName}>Hasan KNF</Text>
          <Text style={styles.userStatus}>Available</Text>
        </View>
        <MaterialCommunityIcons name="qrcode" size={24} color="#00A884" />
      </Pressable>

      <View style={styles.divider} />

      {/* Settings Options */}
      <SettingItem
        name="key-outline"
        title="Account"
        subtitle="Security notifications, change number"
        onPress={() => router.push("/settings/account")}
      />
      <SettingItem
        name="lock-outline"
        title="Privacy"
        subtitle="Last seen, blocked contacts"
        onPress={() => router.push("/settings/privacy")}
      />
      <SettingItem
        name="playlist-check"
        title="Lists"
        subtitle="Manage people and groups"
        onPress={() => router.push("/settings/lists")}
      />
      <SettingItem
        name="chat-outline"
        title="Chats"
        subtitle="Theme, wallpapers, chat history"
        onPress={() => router.push("/settings/chats")}
      />
      <SettingItem
        name="bullhorn-outline"
        title="Broadcasts"
        subtitle="Sent messages to multiple contacts"
        onPress={() => router.push("/settings/broadcasts")}
      />
      <SettingItem
        name="bell-outline"
        title="Notifications"
        subtitle="Message, group & call tones"
        onPress={() => router.push("/settings/notifications")}
      />
      <SettingItem
        name="data-usage"
        title="Storage and data"
        subtitle="Network usage, auto-download"
        onPress={() => router.push("/settings/storage")}
      />
      <SettingItem
        icon="accessibility-outline"
        title="Accessibility"
        subtitle="High contrast, text size"
        onPress={() => router.push("/settings/accessibility")}
      />
      <SettingItem
        name="earth"
        title="App language"
        subtitle="English (phone's language)"
        onPress={() => router.push("/settings/app-lan")}
      />
      <SettingItem
        name="help-circle-outline"
        title="Help"
        subtitle="Help center, contact us, privacy policy"
        onPress={() => router.push("/settings/help-feedback")}
      />
      <SettingItem
        name="update"
        title="App updates"
        onPress={() => router.push("/settings/app-updates")}
      />
      <SettingItem
        name="account-multiple-outline"
        title="Invite a friend"
        onPress={() => console.log("Invite")}
      />

      {/* Meta Section */}
      <View style={styles.metaContainer}>
        <View style={styles.metaHeader}>
          <MaterialCommunityIcons name="infinity" size={20} color="#667781" />
          <Text style={styles.metaText}>Meta</Text>
        </View>
      </View>

      <View style={{ height: 50 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  profileHeader: { flexDirection: "row", padding: 16, alignItems: "center" },
  profileInfo: { flex: 1, marginLeft: 15 },
  userName: { fontSize: 20, color: "#111B21", fontWeight: "400" },
  userStatus: { fontSize: 14, color: "#667781", marginTop: 2 },
  divider: { height: 0.5, backgroundColor: "#F0F2F5" },
  itemRow: { flexDirection: "row", padding: 16, alignItems: "center" },
  iconBox: { width: 35, alignItems: "center" },
  textBox: { marginLeft: 15, flex: 1 },
  title: { fontSize: 16, color: "#111B21" },
  subtitle: { fontSize: 13, color: "#667781", marginTop: 2 },
  metaContainer: { alignItems: "center", marginVertical: 30 },
  metaHeader: { flexDirection: "row", alignItems: "center" },
  metaText: {
    marginLeft: 5,
    fontSize: 14,
    color: "#667781",
    fontWeight: "bold",
  },
});
