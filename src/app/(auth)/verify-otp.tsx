import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

const VerifyOTP = () => {
  const router = useRouter();

  const handleInput = (text: string) => {
    if (text.length === 6) {
      router.replace("/(auth)/setup-profile");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Verifying your number</Text>
      <Text style={styles.subHeader}>
        Waiting to automatically detect an SMS sent to +880 1XXX-XXXXXX.
      </Text>
      <TextInput
        style={styles.otpInput}
        placeholder="- - -  - - -"
        keyboardType="number-pad"
        maxLength={6}
        onChangeText={handleInput}
      />
      <Text style={styles.footer}>Enter 6-digit code</Text>
    </View>
  );
};

export default VerifyOTP;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    padding: 25,
  },
  header: { fontSize: 20, fontWeight: "bold", color: "#00A884", marginTop: 50 },
  subHeader: { color: "#667781", textAlign: "center", marginTop: 15 },
  otpInput: {
    fontSize: 30,
    letterSpacing: 10,
    marginTop: 40,
    borderBottomWidth: 1,
    borderBottomColor: "gray",
    width: "60%",
    textAlign: "center",
  },
  footer: { color: "gray", marginTop: 20 },
});
