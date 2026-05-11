import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { Image, StyleSheet, Text, View } from "react-native";

const SplashScreen = () => {
  const router = useRouter();

  useEffect(() => {
    setTimeout(() => {
      router.replace("/(auth)/welcome");
    }, 2000);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          source={{
            uri: "https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg",
          }}
          style={styles.logo}
        />
      </View>
      <View style={styles.footer}>
        <Text style={styles.from}>from</Text>
        <Text style={styles.meta}>Meta</Text>
      </View>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
  logoContainer: { flex: 1, justifyContent: "center" },
  logo: { width: 80, height: 80 },
  footer: { marginBottom: 50, alignItems: "center" },
  from: { color: "gray", fontSize: 14 },
  meta: {
    color: "#00A884",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 2,
  },
});
