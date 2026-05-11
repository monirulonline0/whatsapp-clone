import React from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { Colors } from "../../constants/Colors";

const Loader = () => (
  <View style={styles.container}>
    <ActivityIndicator size="large" color={Colors.light.tint} />
  </View>
);

export default Loader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "transparent",
  },
});
