import ChatHeader from "@/src/components/chat/ChatHeader";
import ChatInput from "@/src/components/chat/ChatInput";
import MessageBubble from "@/src/components/chat/MessageBubble";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { FlatList, ImageBackground, StyleSheet, View } from "react-native";
import { useChatData } from "../../../hooks/useChatData";

export default function ChatRoom() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { messages, activeUser } = useChatData(id as string);

  return (
    <View style={styles.container}>
      <ChatHeader
        name={activeUser?.name || "User"}
        profilePic={activeUser?.image}
        onBack={() => router.back()}
      />
      <ImageBackground
        source={{
          uri: "https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcdED21.png",
        }}
        style={styles.chatBg}
      >
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MessageBubble message={item} isMine={item.isMine} />
          )}
          contentContainerStyle={{ padding: 10 }}
        />
      </ImageBackground>
      <ChatInput />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F0F2F5" },
  chatBg: { flex: 1 },
});
