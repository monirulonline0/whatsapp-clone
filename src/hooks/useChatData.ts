import { useEffect, useState } from "react";
import { chatService } from "../services/chatService";
import { userService } from "../services/userService";

export const useChatData = (chatId?: string) => {
  const [loading, setLoading] = useState(true);
  const [chats, setChats] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [activeUser, setActiveUser] = useState<any>(null);

  useEffect(() => {
    // Fake delay deya hoyeche jate loading spinner check kora jay
    const loadData = async () => {
      setLoading(true);

      try {
        if (chatId) {
          // Jodi specific chat room hoy
          const chatMessages = chatService.getMessages(chatId);
          setMessages(chatMessages);

          // Chat partner er info anar jonne
          // Amra dore nichhi chat list er participants theke user info asbe
          const chatInfo = chatService
            .getRecentChats()
            .find((c) => c.id === chatId);
          if (chatInfo) {
            const user = userService.getUserProfile(chatInfo.participants[0]);
            setActiveUser(user);
          }
        } else {
          // Jodi main chat list hoy
          const recentChats = chatService.getRecentChats();
          setChats(recentChats);
        }
      } catch (error) {
        console.error("Data load korte somossa hoyeche:", error);
      } finally {
        // 500ms por loading false hobe
        setTimeout(() => setLoading(false), 500);
      }
    };

    loadData();
  }, [chatId]);

  return {
    loading,
    chats,
    messages,
    activeUser,
    // Future-e ekhane sendMessage function add kora jabe
  };
};
