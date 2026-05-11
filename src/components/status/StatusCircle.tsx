import React from "react";
import { StyleSheet, View } from "react-native";
import Avatar from "../shared/Avatar";

const StatusCircle = ({ uri, isSeen }: { uri: string; isSeen?: boolean }) => {
  return (
    <View
      style={[styles.border, { borderColor: isSeen ? "#BDC3C7" : "#25D366" }]}
    >
      <Avatar uri={uri} size={55} />
    </View>
  );
};

export default StatusCircle;

const styles = StyleSheet.create({
  border: {
    padding: 3,
    borderWidth: 2,
    borderRadius: 35,
    borderStyle: "solid",
    justifyContent: "center",
    alignItems: "center",
  },
});
