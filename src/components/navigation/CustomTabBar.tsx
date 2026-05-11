import { BlurView } from "expo-blur";
import React from "react";
import { Platform, StyleSheet } from "react-native";

const CustomTabBar = ({ children }: { children: React.ReactNode }) => {
  return (
    <BlurView intensity={80} tint="light" style={styles.container}>
      {children}
    </BlurView>
  );
};

export default CustomTabBar;

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: Platform.OS === "ios" ? 90 : 70,
    borderTopWidth: 0.5,
    borderTopColor: "rgba(0,0,0,0.1)",
  },
});
