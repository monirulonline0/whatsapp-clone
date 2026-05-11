import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Avatar from "../shared/Avatar";

const MyStatusRow = () => {
  return (
    <Pressable style={styles.container}>
      <View>
        <Avatar uri="https://via.placeholder.com/150" size={55} />
        <View style={styles.addIconContainer}>
          <MaterialCommunityIcons name="plus" size={16} color="white" />
        </View>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>My status</Text>
        <Text style={styles.subtitle}>Tap to add status update</Text>
      </View>
    </Pressable>
  );
};

export default MyStatusRow;

const styles = StyleSheet.create({
  container: { flexDirection: "row", padding: 15, alignItems: "center" },
  textContainer: { marginLeft: 15 },
  title: { fontSize: 16, fontWeight: "bold" },
  subtitle: { fontSize: 14, color: "gray", marginTop: 2 },
  addIconContainer: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#00A884",
    borderRadius: 10,
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
});
