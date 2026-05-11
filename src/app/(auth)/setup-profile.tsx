import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import CustomButton from "../../components/shared/CustomButton";

const SetupProfile = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Profile info</Text>
      <Text style={styles.subHeader}>
        Please provide your name and an optional profile photo
      </Text>
      <Pressable style={styles.avatarCircle}>
        <MaterialCommunityIcons name="camera-plus" size={35} color="gray" />
      </Pressable>
      <View style={styles.inputContainer}>
        <TextInput style={styles.input} placeholder="Type your name here" />
        <MaterialCommunityIcons
          name="emoticon-happy-outline"
          size={24}
          color="gray"
        />
      </View>
      <View style={{ marginTop: "auto", marginBottom: 50 }}>
        <CustomButton
          title="NEXT"
          onPress={() => router.replace("/(main)/(tabs)")}
        />
      </View>
    </View>
  );
};

export default SetupProfile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    padding: 25,
  },
  header: { fontSize: 20, fontWeight: "bold", color: "#00A884", marginTop: 50 },
  subHeader: {
    color: "#667781",
    textAlign: "center",
    marginTop: 15,
    marginBottom: 30,
  },
  avatarCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#F0F2F5",
    justifyContent: "center",
    alignItems: "center",
  },
  inputContainer: {
    flexDirection: "row",
    borderBottomWidth: 1.5,
    borderBottomColor: "#00A884",
    width: "100%",
    marginTop: 30,
    alignItems: "center",
  },
  input: { flex: 1, fontSize: 18, paddingBottom: 5 },
});
