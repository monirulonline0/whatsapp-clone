import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import MainHeader from "../../../components/navigation/MainHeader";
import Avatar from "../../../components/shared/Avatar";
import { DUMMY_CALLS } from "../../../data/callLogs";

export default function CallsScreen() {
  return (
    <View style={styles.container}>
      <MainHeader />
      <FlatList
        data={DUMMY_CALLS}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={() => <Text style={styles.title}>Recent</Text>}
        renderItem={({ item }) => (
          <View style={styles.callRow}>
            <Avatar uri={item.image} size={50} />
            <View style={styles.callInfo}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  title: { fontSize: 16, fontWeight: "bold", margin: 15 },
  callRow: { flexDirection: "row", padding: 15, alignItems: "center" },
  callInfo: { marginLeft: 15 },
  name: { fontSize: 16, fontWeight: "500" },
  time: { color: "gray" },
});
