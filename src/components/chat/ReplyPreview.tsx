import React from "react";
import { StyleSheet, Text, View } from "react-native";

const ReplyPreview = ({ message }: any) => {
  return (
    <View style={styles.container}>
      <View style={styles.bar} />
      <View style={styles.content}>
        <Text style={styles.sender}>Hasan KNF</Text>
        <Text style={styles.text} numberOfLines={1}>
          {message || "This is a replied message..."}
        </Text>
      </View>
    </View>
  );
};

export default ReplyPreview;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "rgba(0,0,0,0.05)",
    margin: 5,
    borderRadius: 8,
    overflow: "hidden",
  },
  bar: { width: 4, backgroundColor: "#00A884" },
  content: { padding: 8 },
  sender: { fontWeight: "bold", color: "#00A884", fontSize: 13 },
  text: { color: "gray", fontSize: 13 },
});
