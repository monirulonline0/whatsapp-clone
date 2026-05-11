import {
    MaterialCommunityIcons
} from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const icons = [
  { name: "file-document", label: "Document", color: "#7F66FF" },
  { name: "camera", label: "Camera", color: "#FF4593" },
  { name: "image", label: "Gallery", color: "#C071FF" },
  { name: "headphones", label: "Audio", color: "#FF912C" },
  { name: "map-marker", label: "Location", color: "#06D755" },
  { name: "account", label: "Contact", color: "#009DE2" },
];

const AttachmentMenu = () => {
  return (
    <View style={styles.container}>
      {icons.map((item, index) => (
        <View key={index} style={styles.item}>
          <View style={[styles.iconCircle, { backgroundColor: item.color }]}>
            <MaterialCommunityIcons
              name={item.name as any}
              size={26}
              color="white"
            />
          </View>
          <Text style={styles.label}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
};

export default AttachmentMenu;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    backgroundColor: "white",
    padding: 20,
    borderRadius: 20,
    margin: 10,
    elevation: 5,
  },
  item: { width: "33.3%", alignItems: "center", marginBottom: 20 },
  iconCircle: {
    width: 55,
    height: 55,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  label: { marginTop: 8, fontSize: 12, color: "#667781" },
});
