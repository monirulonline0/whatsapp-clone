import { DUMMY_CHATS, DUMMY_MESSAGES } from "../data/chatHistory";

export const chatService = {
  // Main chat list er data
  getRecentChats: () => {
    // Ekhane pore Firebase query hobe
    return DUMMY_CHATS;
  },

  // Specific chat room er messages
  getMessages: (chatId: string) => {
    return DUMMY_MESSAGES[chatId as keyof typeof DUMMY_MESSAGES] || [];
  },

  sendMessage: (chatId: string, text: string) => {
    console.log(`Sending "${text}" to ${chatId}`);
    // Future: Firebase push logic
  },
};
