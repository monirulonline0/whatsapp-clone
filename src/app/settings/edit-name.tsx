import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function EditName() {
  const [name, setName] = useState("Hasan KNF");
  const router = useRouter();
  const maxChar = 25;

  const handleSave = () => {
    if (name.trim().length === 0) return;
    // Future: Firebase update logic here
    router.replace({
      pathname: "/settings/profile",
      params: { newName: name },
    });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.label}>Enter your name</Text>

        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            autoFocus
            maxLength={maxChar}
          />
          <View style={styles.inputIcons}>
            <Text style={styles.count}>{maxChar - name.length}</Text>
            <MaterialCommunityIcons
              name="emoticon-outline"
              size={24}
              color="#667781"
              style={{ marginLeft: 10 }}
            />
          </View>
        </View>

        <Text style={styles.hint}>
          This is not a username or pin. This name will be visible to your
          WhatsApp contacts.
        </Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveBtnText}>Save</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  content: { padding: 25 },
  label: { color: "#00A884", fontSize: 13, fontWeight: "500" },
  inputWrapper: {
    flexDirection: "row",
    borderBottomWidth: 2,
    borderBottomColor: "#00A884",
    alignItems: "center",
    marginTop: 5,
  },
  input: { flex: 1, fontSize: 18, color: "#111B21", paddingVertical: 10 },
  inputIcons: { flexDirection: "row", alignItems: "center" },
  count: { color: "#667781", fontSize: 14 },
  hint: { color: "#667781", fontSize: 13, marginTop: 15, lineHeight: 20 },
  footer: { marginTop: "auto", padding: 20, alignItems: "flex-end" },
  saveBtn: {
    backgroundColor: "#00A884",
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 25,
    elevation: 2,
  },
  saveBtnText: { color: "white", fontWeight: "bold", fontSize: 15 },
});
