import { StyleSheet, Text, View } from "react-native";
import { Colors } from "../../constants/Colors";

const MessageBubble = ({ message, isMine }: any) => {
  return (
    <View style={[styles.container, isMine ? styles.mine : styles.other]}>
      <Text style={styles.text}>{message.text}</Text>
      <Text style={styles.time}>{message.time}</Text>
    </View>
  );
};

export default MessageBubble;

const styles = StyleSheet.create({
  container: {
    padding: 10,
    borderRadius: 10,
    marginVertical: 5,
    maxWidth: "80%",
  },
  mine: { alignSelf: "flex-end", backgroundColor: Colors.light.outgoingBubble },
  other: {
    alignSelf: "flex-start",
    backgroundColor: Colors.light.incomingBubble,
  },
  text: { fontSize: 15 },
  time: { fontSize: 10, alignSelf: "flex-end", marginTop: 5, color: "gray" },
});
