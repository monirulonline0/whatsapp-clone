import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Avatar from "../shared/Avatar";

const ChatListItem = ({ item, onPress }: any) => {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <Avatar uri={item.profilePic} size={55} />
      <View style={styles.content}>
        <View style={styles.row}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.time}>{item.time}</Text>
        </View>
        <Text numberOfLines={1} style={styles.lastMessage}>
          {item.lastMessage}
        </Text>
      </View>
    </Pressable>
  );
};

export default ChatListItem;

const styles = StyleSheet.create({
  container: { flexDirection: "row", padding: 15, alignItems: "center" },
  content: {
    flex: 1,
    marginLeft: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: "#eee",
    paddingBottom: 10,
  },
  row: { flexDirection: "row", justifyContent: "space-between" },
  name: { fontSize: 16, fontWeight: "bold" },
  time: { fontSize: 12, color: "gray" },
  lastMessage: { fontSize: 14, color: "gray", marginTop: 2 },
});
