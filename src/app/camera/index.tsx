import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<"back" | "front">("back");
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [caption, setCaption] = useState("");
  const cameraRef = useRef<any>(null);
  const router = useRouter();

  if (!permission) return <View />;
  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>
          We need your permission to use the camera
        </Text>
        <TouchableOpacity
          onPress={requestPermission}
          style={styles.permissionBtn}
        >
          <Text style={{ color: "white", fontWeight: "bold" }}>
            Grant Permission
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePicture = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.8 });
      setCapturedImage(photo.uri);
    }
  };

  const handleSend = () => {
    // WhatsApp e ekhane chobi pathano hoy, amra ekhon shudhu success message dekhabo
    Alert.alert("Success", "Photo shared successfully!", [
      {
        text: "OK",
        onPress: () => {
          setCapturedImage(null);
          router.back();
        },
      },
    ]);
  };

  // --- PREVIEW UI ---
  if (capturedImage) {
    return (
      <View style={styles.container}>
        <Image
          source={{ uri: capturedImage }}
          style={StyleSheet.absoluteFill}
        />

        <View style={styles.previewHeader}>
          <TouchableOpacity onPress={() => setCapturedImage(null)}>
            <Ionicons name="close" size={30} color="white" />
          </TouchableOpacity>
          <View style={styles.editTools}>
            <MaterialCommunityIcons name="crop" size={26} color="white" />
            <MaterialCommunityIcons
              name="sticker-emoji"
              size={26}
              color="white"
              style={styles.toolIcon}
            />
            <MaterialCommunityIcons
              name="format-text"
              size={26}
              color="white"
              style={styles.toolIcon}
            />
            <MaterialCommunityIcons
              name="pencil-outline"
              size={26}
              color="white"
              style={styles.toolIcon}
            />
          </View>
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.previewFooter}
        >
          <View style={styles.inputRow}>
            <View style={styles.captionBox}>
              <MaterialCommunityIcons
                name="image-plus"
                size={24}
                color="white"
              />
              <TextInput
                style={styles.input}
                placeholder="Add a caption..."
                placeholderTextColor="#ccc"
                value={caption}
                onChangeText={setCaption}
              />
              <MaterialCommunityIcons
                name="timer-outline"
                size={24}
                color="white"
              />
            </View>
            <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
              <Ionicons name="send" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </View>
    );
  }

  // --- MAIN CAMERA UI ---
  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing={facing} ref={cameraRef}>
        <View style={styles.cameraOverlay}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="close" size={30} color="white" />
            </TouchableOpacity>
            <TouchableOpacity>
              <MaterialCommunityIcons
                name="flash-off"
                size={26}
                color="white"
              />
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <TouchableOpacity style={styles.galleryIcon}>
              <Ionicons name="images-outline" size={28} color="white" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.captureBtn} onPress={takePicture}>
              <View style={styles.innerCircle} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.flipIcon}
              onPress={() => setFacing(facing === "back" ? "front" : "back")}
            >
              <MaterialCommunityIcons
                name="camera-flip-outline"
                size={28}
                color="white"
              />
            </TouchableOpacity>
          </View>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "black" },
  camera: { flex: 1 },
  cameraOverlay: { flex: 1, justifyContent: "space-between", padding: 20 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 40,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    marginBottom: 20,
  },
  captureBtn: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 5,
    borderColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
  innerCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "white",
  },
  galleryIcon: { padding: 10 }, // Fix: added styles.galleryIcon
  flipIcon: { padding: 10 }, // Fix: added styles.flipIcon

  // Preview Styles
  previewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
    marginTop: 40,
  },
  editTools: { flexDirection: "row" },
  toolIcon: { marginLeft: 20 },
  previewFooter: {
    position: "absolute",
    bottom: 20,
    width: "100%",
    paddingHorizontal: 10,
  },
  inputRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  captionBox: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 25,
    paddingHorizontal: 15,
    alignItems: "center",
    height: 50,
  },
  input: { flex: 1, color: "white", marginLeft: 10, fontSize: 16 },
  sendBtn: {
    backgroundColor: "#00A884",
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },

  // Permission
  permissionContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "white",
  },
  permissionText: { textAlign: "center", marginBottom: 20, fontSize: 16 },
  permissionBtn: { backgroundColor: "#00A884", padding: 15, borderRadius: 10 },
});
