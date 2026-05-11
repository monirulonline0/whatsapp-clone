import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { Colors } from "../../constants/Colors";

const ChatInput = () => {
  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <MaterialCommunityIcons
          name="emoticon-happy-outline"
          size={24}
          color="gray"
        />
        <TextInput style={styles.input} placeholder="Message" multiline />
        <Ionicons name="attach" size={24} color="gray" />
        <MaterialCommunityIcons
          name="camera"
          size={24}
          color="gray"
          style={{ marginLeft: 10 }}
        />
      </View>
      <Pressable style={styles.sendButton}>
        <MaterialCommunityIcons name="microphone" size={24} color="white" />
      </Pressable>
    </View>
  );
};

export default ChatInput;

const styles = StyleSheet.create({
  container: { flexDirection: "row", padding: 10, alignItems: "center" },
  inputContainer: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "white",
    borderRadius: 25,
    paddingHorizontal: 15,
    alignItems: "center",
    marginRight: 10,
  },
  input: { flex: 1, paddingVertical: 10, marginHorizontal: 10 },
  sendButton: {
    backgroundColor: Colors.light.tint,
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
});
