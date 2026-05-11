import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import React from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import Avatar from "../../components/shared/Avatar";

interface ContactItem {
  id: string;
  name: string;
  icon?: string; // '?' mane holo eita optional
  color?: string;
  status?: string;
  image?: string;
}

const CONTACT_OPTIONS = [
  { id: "1", name: "New group", icon: "account-group", color: "#00A884" },
  { id: "2", name: "New contact", icon: "account-plus", color: "#00A884" },
  {
    id: "3",
    name: "New community",
    icon: "account-group-outline",
    color: "#00A884",
  },
];

// Dummy Contact Data (Tumi pore Firebase theke niye ashbe)
const DUMMY_CONTACTS = [
  {
    id: "4",
    name: "Abir Hossain",
    status: "Hey there! I am using WhatsApp.",
    image: "",
  },
  { id: "5", name: "Sumiya Akter", status: "Available", image: "" },
  { id: "6", name: "Tanvir Ahmed", status: "At the gym", image: "" },
];

export default function ContactsScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Header title stack theke control kora jay, kintu ekhane custom kora valo */}
      <Stack.Screen options={{ title: "Select contact", headerShown: true }} />

      <FlatList
        data={[...CONTACT_OPTIONS, ...DUMMY_CONTACTS]}
        keyExtractor={(item) => item.id}
        renderItem={({ item }: { item: ContactItem }) => (
          <Pressable
            style={styles.contactItem}
            onPress={() => console.log("Selected:", item.name)}
          >
            {/* 'icon' in item — evabe check korle TypeScript khushi thake */}
            {"icon" in item && item.icon ? (
              <View
                style={[styles.iconCircle, { backgroundColor: item.color }]}
              >
                <MaterialCommunityIcons
                  name={item.icon as any}
                  size={24}
                  color="white"
                />
              </View>
            ) : (
              <Avatar uri={item.image} size={45} />
            )}

            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              {item.status && <Text style={styles.status}>{item.status}</Text>}
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  contactItem: { flexDirection: "row", padding: 15, alignItems: "center" },
  iconCircle: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    justifyContent: "center",
    alignItems: "center",
  },
  info: { marginLeft: 15 },
  name: { fontSize: 16, fontWeight: "500" },
  status: { color: "gray", fontSize: 13, marginTop: 2 },
});
