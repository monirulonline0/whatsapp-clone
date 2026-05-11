import React from "react";
import { Switch, Text, View } from "react-native";

const Access = () => {
  return (
    <View style={{ flex: 1, backgroundColor: "white", padding: 20 }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: 16 }}>High contrast text</Text>
        <Switch value={false} />
      </View>
    </View>
  );
};

export default Access;
