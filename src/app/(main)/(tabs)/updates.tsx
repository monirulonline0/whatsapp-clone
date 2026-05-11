import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import MainHeader from "../../../components/navigation/MainHeader";
import ChannelItem from "../../../components/status/ChannelItem";
import MyStatusRow from "../../../components/status/MyStatusRow";

export default function UpdatesScreen() {
  return (
    <View style={styles.container}>
      <MainHeader />
      <ScrollView>
        <Text style={styles.sectionTitle}>Status</Text>
        <MyStatusRow />

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Channels</Text>
        <ChannelItem
          name="WhatsApp"
          lastUpdate="Official WhatsApp channel"
          image="https://via.placeholder.com/150"
        />
        <ChannelItem
          name="Real Madrid"
          lastUpdate="Hala Madrid! Check the latest scores."
          image="https://via.placeholder.com/150"
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  sectionTitle: { fontSize: 20, fontWeight: "bold", margin: 15 },
  divider: { height: 1, backgroundColor: "#eee", marginVertical: 10 },
});
