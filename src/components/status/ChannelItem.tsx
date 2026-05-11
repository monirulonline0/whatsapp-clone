import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Avatar from "../shared/Avatar";

const ChannelItem = ({ name, lastUpdate, image }: any) => {
  return (
    <View style={styles.container}>
      <Avatar uri={image} size={45} />
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>
          {name}
        </Text>
        <Text style={styles.update} numberOfLines={1}>
          {lastUpdate}
        </Text>
      </View>
      <Pressable style={styles.followButton}>
        <Text style={styles.followText}>Follow</Text>
      </Pressable>
    </View>
  );
};

export default ChannelItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 15,
  },
  content: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontWeight: "500" },
  update: { fontSize: 13, color: "gray" },
  followButton: {
    backgroundColor: "#E7FCE3",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  followText: { color: "#008069", fontWeight: "600", fontSize: 14 },
});
