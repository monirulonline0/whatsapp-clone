import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function ChangePhone() {
  const [oldPhone, setOldPhone] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>
          Enter your old phone number with country code, then enter your new
          phone number with country code.
        </Text>
      </View>

      <View style={styles.inputSection}>
        <Text style={styles.label}>Old phone number</Text>
        <View style={styles.phoneInputRow}>
          <TextInput
            placeholder="+880"
            style={styles.countryCode}
            keyboardType="phone-pad"
          />
          <TextInput
            style={styles.phoneNumber}
            placeholder="phone number"
            value={oldPhone}
            onChangeText={setOldPhone}
            keyboardType="phone-pad"
          />
        </View>

        <Text style={[styles.label, { marginTop: 30 }]}>New phone number</Text>
        <View style={styles.phoneInputRow}>
          <TextInput
            placeholder="+880"
            style={styles.countryCode}
            keyboardType="phone-pad"
          />
          <TextInput
            style={styles.phoneNumber}
            placeholder="phone number"
            value={newPhone}
            onChangeText={setNewPhone}
            keyboardType="phone-pad"
          />
        </View>
      </View>

      <TouchableOpacity
        style={[
          styles.nextBtn,
          (!oldPhone || !newPhone) && { backgroundColor: "#ccc" },
        ]}
        onPress={() => oldPhone && newPhone && alert("Verification code sent!")}
        disabled={!oldPhone || !newPhone}
      >
        <Text style={styles.nextText}>NEXT</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  header: { padding: 20 },
  headerText: { color: "#667781", textAlign: "center", lineHeight: 22 },
  inputSection: { paddingHorizontal: 40, marginTop: 20 },
  label: { color: "#111B21", fontSize: 14, fontWeight: "500" },
  phoneInputRow: {
    flexDirection: "row",
    borderBottomWidth: 1.5,
    borderBottomColor: "#00A884",
    marginTop: 10,
    gap: 15,
  },
  countryCode: {
    width: 50,
    fontSize: 16,
    paddingVertical: 8,
    color: "#111B21",
  },
  phoneNumber: { flex: 1, fontSize: 16, paddingVertical: 8, color: "#111B21" },
  nextBtn: {
    backgroundColor: "#00A884",
    alignSelf: "center",
    marginTop: 50,
    paddingHorizontal: 40,
    paddingVertical: 12,
    borderRadius: 25,
  },
  nextText: { color: "white", fontWeight: "bold" },
});
