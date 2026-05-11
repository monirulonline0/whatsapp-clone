import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import HeaderIcons from "./HeaderIcons";

const MainHeader = () => {
  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.logoText}>WhatsApp</Text>
        <HeaderIcons />
      </View>
    </SafeAreaView>
  );
};

export default MainHeader;

const styles = StyleSheet.create({
  safeArea: { backgroundColor: "white" },
  container: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  logoText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#00A884",
  },
});
