import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { Colors } from "../../constants/Colors";

const HomeHeader = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>WhatsApp</Text>
      <View style={styles.icons}>
        <MaterialCommunityIcons name="camera-outline" size={24} color="black" />
        <Ionicons
          name="search"
          size={24}
          color="black"
          style={{ marginHorizontal: 20 }}
        />
        <MaterialCommunityIcons name="dots-vertical" size={24} color="black" />
      </View>
    </View>
  );
};

export default HomeHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: "white",
  },
  title: { fontSize: 22, fontWeight: "bold", color: Colors.light.tint },
  icons: { flexDirection: "row", alignItems: "center" },
});
