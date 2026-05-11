import Avatar from "@/src/components/shared/Avatar";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function ProfileScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  // States
  const [name, setName] = useState("Hasan KNF");
  const [about, setAbout] = useState("Available");
  const [profileImage, setProfileImage] = useState(
    "https://via.placeholder.com/400",
  );
  const [isPreviewVisible, setIsPreviewVisible] = useState(false);

  // Check for updates from other screens
  useEffect(() => {
    if (params.newName) setName(params.newName as string);
    if (params.newAbout) setAbout(params.newAbout as string);
  }, [params.newName, params.newAbout]);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.avatarSection}>
        <View style={styles.avatarWrapper}>
          <Pressable onPress={() => setIsPreviewVisible(true)}>
            <Avatar uri={profileImage} size={160} />
          </Pressable>
          <Pressable style={styles.editImageBtn} onPress={pickImage}>
            <MaterialCommunityIcons name="pencil" size={18} color="white" />
            <Text style={styles.editImageText}>Edit</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.infoContainer}>
        {/* Name */}
        <Pressable
          style={styles.itemRow}
          onPress={() =>
            router.push({
              pathname: "/settings/edit-name",
              params: { currentName: name },
            })
          }
        >
          <View style={styles.iconColumn}>
            <MaterialCommunityIcons
              name="account-outline"
              size={24}
              color="#667781"
            />
          </View>
          <View style={styles.contentColumn}>
            <Text style={styles.label}>Name</Text>
            <Text style={styles.value}>{name}</Text>
            <Text style={styles.hint}>
              This is not a username. This name will be visible to your WhatsApp
              contacts.
            </Text>
          </View>
          <MaterialCommunityIcons name="pencil" size={20} color="#00A884" />
        </Pressable>

        <View style={styles.divider} />

        {/* About */}
        <Pressable
          style={styles.itemRow}
          onPress={() =>
            router.push({
              pathname: "/settings/edit-about",
              params: { currentAbout: about },
            })
          }
        >
          <View style={styles.iconColumn}>
            <MaterialCommunityIcons
              name="information-outline"
              size={24}
              color="#667781"
            />
          </View>
          <View style={styles.contentColumn}>
            <Text style={styles.label}>About</Text>
            <Text style={styles.value}>{about}</Text>
          </View>
          <MaterialCommunityIcons name="pencil" size={20} color="#00A884" />
        </Pressable>

        <View style={styles.divider} />

        {/* Phone */}
        <Pressable
          style={styles.itemRow}
          onPress={() => router.push("/settings/change-phone")}
        >
          <View style={styles.iconColumn}>
            <MaterialCommunityIcons
              name="phone-outline"
              size={24}
              color="#667781"
            />
          </View>
          <View style={styles.contentColumn}>
            <Text style={styles.label}>Phone</Text>
            <Text style={styles.value}>+880 1XXX-XXXXXX</Text>
          </View>
        </Pressable>

        <View style={styles.divider} />

        {/* Links */}
        <Pressable
          style={styles.itemRow}
          onPress={() => router.push("/settings/links")}
        >
          <View style={styles.iconColumn}>
            <MaterialCommunityIcons
              name="link-variant"
              size={24}
              color="#667781"
            />
          </View>
          <View style={styles.contentColumn}>
            <Text style={styles.label}>Links</Text>
            <Text style={[styles.value, { color: "#00A884" }]}>Add links</Text>
          </View>
        </Pressable>
      </View>

      {/* Image Preview Modal */}
      <Modal visible={isPreviewVisible} transparent={true} animationType="fade">
        <View style={styles.modalBg}>
          <View style={styles.modalHeader}>
            <Pressable onPress={() => setIsPreviewVisible(false)}>
              <Ionicons name="arrow-back" size={24} color="white" />
            </Pressable>
            <Text style={styles.headerTitle}>Profile photo</Text>
            <MaterialCommunityIcons
              name="share-variant"
              size={24}
              color="white"
            />
          </View>
          <View style={styles.fullImageContainer}>
            <Image
              source={{ uri: profileImage }}
              style={styles.fullImage}
              resizeMode="contain"
            />
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  avatarSection: { alignItems: "center", paddingVertical: 30 },
  avatarWrapper: { alignItems: "center", position: "relative" },
  editImageBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#00A884",
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginTop: -20,
    borderWidth: 3,
    borderColor: "white",
    elevation: 3,
  },
  editImageText: {
    color: "white",
    marginLeft: 5,
    fontSize: 14,
    fontWeight: "500",
  },
  infoContainer: { paddingTop: 10 },
  itemRow: {
    flexDirection: "row",
    paddingHorizontal: 25,
    paddingVertical: 18,
    alignItems: "flex-start",
  },
  iconColumn: { width: 40 },
  contentColumn: { flex: 1, marginLeft: 10 },
  label: { fontSize: 14, color: "#667781", marginBottom: 4 },
  value: { fontSize: 16, color: "#111B21" },
  hint: { fontSize: 12, color: "#667781", marginTop: 8, lineHeight: 18 },
  divider: { height: 0.5, backgroundColor: "#F0F2F5", marginLeft: 75 },
  modalBg: { flex: 1, backgroundColor: "black" },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    marginTop: 30,
  },
  headerTitle: { color: "white", fontSize: 20, flex: 1, marginLeft: 30 },
  fullImageContainer: { flex: 1, justifyContent: "center" },
  fullImage: { width: "100%", height: "80%" },
});
