import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Avatar from "../shared/Avatar";

const ChatHeader = ({ name, profilePic, onBack }: any) => {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <Pressable onPress={onBack}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </Pressable>
        <Avatar uri={profilePic} size={35} />
        <View style={styles.userInfo}>
          <Text style={styles.name} numberOfLines={1}>
            {name}
          </Text>
          <Text style={styles.status}>online</Text>
        </View>
      </View>
      <View style={styles.right}>
        <Ionicons name="videocam" size={24} color="black" />
        <Ionicons
          name="call"
          size={22}
          color="black"
          style={{ marginHorizontal: 20 }}
        />
        <MaterialCommunityIcons name="dots-vertical" size={24} color="black" />
      </View>
    </View>
  );
};

export default ChatHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    backgroundColor: "white",
  },
  left: { flexDirection: "row", alignItems: "center", flex: 1, gap: 10 },
  userInfo: { marginLeft: 5 },
  name: { fontSize: 16, fontWeight: "bold" },
  status: { fontSize: 12, color: "gray" },
  right: { flexDirection: "row", alignItems: "center" },
});
