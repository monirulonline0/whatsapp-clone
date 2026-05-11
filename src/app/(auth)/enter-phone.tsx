import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import CustomButton from "../../components/shared/CustomButton";

const EnterPhone = () => {
  const [phone, setPhone] = useState("");
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Enter your phone number</Text>
      <Text style={styles.subHeader}>
        WhatsApp will need to verify your number.
      </Text>
      <View style={styles.inputContainer}>
        <Text style={styles.countryCode}>+880</Text>
        <TextInput
          style={styles.input}
          placeholder="phone number"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
      </View>
      <View style={{ marginTop: 50 }}>
        <CustomButton
          title="NEXT"
          onPress={() => router.push("/(auth)/verify-otp")}
        />
      </View>
    </View>
  );
};

export default EnterPhone;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    padding: 25,
  },
  header: { fontSize: 20, fontWeight: "bold", color: "#00A884", marginTop: 50 },
  subHeader: { color: "#667781", textAlign: "center", marginTop: 15 },
  inputContainer: {
    flexDirection: "row",
    borderBottomWidth: 1.5,
    borderBottomColor: "#00A884",
    width: "70%",
    marginTop: 30,
    alignItems: "center",
  },
  countryCode: { fontSize: 18, paddingBottom: 5 },
  input: { flex: 1, fontSize: 18, marginLeft: 10, paddingBottom: 5 },
});
