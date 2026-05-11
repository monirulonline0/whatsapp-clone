import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const filters = ["All", "Unread", "Favorites", "Groups"];

const FilterPills = () => {
  const [active, setActive] = useState("All");

  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {filters.map((filter) => (
          <Pressable
            key={filter}
            onPress={() => setActive(filter)}
            style={[styles.pill, active === filter && styles.activePill]}
          >
            <Text style={[styles.text, active === filter && styles.activeText]}>
              {filter}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};

export default FilterPills;

const styles = StyleSheet.create({
  wrapper: { backgroundColor: "white", paddingVertical: 10 },
  container: { paddingHorizontal: 15, gap: 8 },
  pill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#F0F2F5",
  },
  activePill: { backgroundColor: "#D7F8E8" },
  text: { color: "#667781", fontWeight: "500" },
  activeText: { color: "#008069" },
});
