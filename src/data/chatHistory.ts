export const DUMMY_CHATS = [
  {
    id: "c1",
    participants: ["u1"], // ID of Hasan KNF
    lastMessage: "Messages and calls are end-to-end encrypted.",
    time: "1:17 PM",
    unreadCount: 0,
    isGroup: false,
  },
  {
    id: "c2",
    participants: ["u2"], // ID of Shakil
    lastMessage: "Ki obostha bhai?",
    time: "Yesterday",
    unreadCount: 3,
    isGroup: false,
  },
];

export const DUMMY_MESSAGES = {
  c1: [
    { id: "m1", text: "Hey!", time: "1:10 PM", isMine: false },
    {
      id: "m2",
      text: "Messages and calls are end-to-end encrypted.",
      time: "1:17 PM",
      isMine: true,
    },
  ],
};
