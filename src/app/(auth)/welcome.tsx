import { useRouter } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import CustomButton from "../../components/shared/CustomButton";

const WelcomeScreen = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to WhatsApp</Text>
      <Image
        source={{
          uri: "https://static.whatsapp.net/rsrc.php/v3/y7/r/DS_Wf0By31L.png",
        }}
        style={styles.illustration}
      />
      <Text style={styles.description}>
        Read our <Text style={styles.link}>Privacy Policy</Text>. Tap "Agree and
        continue" to accept the{" "}
        <Text style={styles.link}>Terms of Service</Text>.
      </Text>
      <CustomButton
        title="AGREE AND CONTINUE"
        onPress={() => router.push("/(auth)/enter-phone")}
      />
    </View>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    padding: 20,
    justifyContent: "space-around",
  },
  title: { fontSize: 28, fontWeight: "bold", marginTop: 40, color: "#111B21" },
  illustration: { width: 250, height: 250, borderRadius: 125 },
  description: {
    textAlign: "center",
    color: "#667781",
    lineHeight: 20,
    paddingHorizontal: 10,
  },
  link: { color: "#00A884" },
});
