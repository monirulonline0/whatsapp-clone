import { useRouter } from "expo-router";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";

// Path update: 4-ta dot (../../../../)
import ChatListItem from "../../../components/home/ChatListItem";
import FilterPills from "../../../components/home/FilterPills";
import FloatingButton from "../../../components/home/FloatingButton"; // Ekhanei shob logic thakbe
import MainHeader from "../../../components/navigation/MainHeader";
import Loader from "../../../components/shared/Loader";
import SearchBar from "../../../components/shared/SearchBar";
import { useChatData } from "../../../hooks/useChatData";

export default function ChatsScreen() {
  const { chats, loading } = useChatData();
  const router = useRouter();

  if (loading) return <Loader />;

  return (
    <View style={styles.container}>
      <MainHeader />

      <FlatList
        data={chats}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={() => (
          <>
            <SearchBar placeholder="Search..." />
            <FilterPills />
          </>
        )}
        renderItem={({ item }) => (
          <ChatListItem
            item={item}
            onPress={() => router.push(`/(main)/chats/${item.id}`)}
          />
        )}
        contentContainerStyle={{ paddingBottom: 120 }}
      />

      {/* Ekhan theke manually likha code gulo bad diye shudhu component-ta call koro */}
      <FloatingButton />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
});
