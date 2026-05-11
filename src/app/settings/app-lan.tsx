import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const languages = [
  { name: "English", sub: "(phone's language)" },
  { name: "বাংলা", sub: "Bengali" },
  { name: "हिन्दी", sub: "Hindi" },
  { name: "العربية", sub: "Arabic" },
];

export default function LanguageScreen() {
  const [selected, setSelected] = useState("English");

  return (
    <ScrollView style={styles.container}>
      {languages.map((lang, index) => (
        <Pressable
          key={index}
          style={styles.row}
          onPress={() => setSelected(lang.name)}
        >
          <MaterialCommunityIcons
            name={selected === lang.name ? "radiobox-marked" : "radiobox-blank"}
            size={24}
            color={selected === lang.name ? "#00A884" : "#667781"}
          />
          <View style={{ marginLeft: 20 }}>
            <Text style={styles.title}>{lang.name}</Text>
            <Text style={styles.subtitle}>{lang.sub}</Text>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  row: { flexDirection: "row", padding: 16, alignItems: "center" },
  title: { fontSize: 16, color: "#111B21" },
  subtitle: { fontSize: 14, color: "#667781" },
});
