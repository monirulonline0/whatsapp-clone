import React from "react";
import { Image, StyleSheet, View } from "react-native";

const Avatar = ({ uri, size = 50 }: { uri?: string; size?: number }) => {
  return (
    <View
      style={[
        styles.container,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      <Image
        source={{ uri: uri || "https://via.placeholder.com/150" }}
        style={{ width: size, height: size, borderRadius: size / 2 }}
      />
    </View>
  );
};

export default Avatar;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#ccc",
    overflow: "hidden",
  },
});
