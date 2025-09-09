import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Settings, Key, Shield, Info, Trash2 } from "lucide-react-native";
import { useSuperKey } from "@/providers/SuperKeyProvider";
import * as Haptics from "expo-haptics";

export default function SettingsScreen() {
  const { superKey, setSuperKey, clearHistory } = useSuperKey();
  const [currentKey, setCurrentKey] = useState("");
  const [newKey, setNewKey] = useState("");
  const [confirmKey, setConfirmKey] = useState("");
  const [showChangeKey, setShowChangeKey] = useState(false);

  const handleChangeKey = () => {
    if (currentKey !== superKey) {
      Alert.alert("Error", "Current Super Key is incorrect");
      return;
    }

    if (newKey.length < 4) {
      Alert.alert("Error", "New Super Key must be at least 4 characters");
      return;
    }

    if (newKey !== confirmKey) {
      Alert.alert("Error", "New Super Keys don't match");
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSuperKey(newKey);
    setCurrentKey("");
    setNewKey("");
    setConfirmKey("");
    setShowChangeKey(false);
    Alert.alert("Success", "Super Key updated successfully!");
  };

  const handleClearData = () => {
    Alert.alert(
      "Clear All Data",
      "This will clear all history. Your Super Key will remain. Continue?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: () => {
            clearHistory();
            Haptics.notificationAsync(
              Haptics.NotificationFeedbackType.Success
            );
            Alert.alert("Success", "All data cleared");
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={["#7C3AED", "#A78BFA"]}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <Settings size={32} color="#FFFFFF" />
          <Text style={styles.headerTitle}>Settings</Text>
          <Text style={styles.headerSubtitle}>Manage your MojiCode app</Text>
        </View>
      </LinearGradient>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.content}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Key size={20} color="#7C3AED" />
              <Text style={styles.sectionTitle}>Super Key</Text>
            </View>

            {!showChangeKey ? (
              <TouchableOpacity
                style={styles.changeKeyButton}
                onPress={() => setShowChangeKey(true)}
              >
                <Text style={styles.changeKeyButtonText}>
                  Change Super Key
                </Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.changeKeyForm}>
                <TextInput
                  style={styles.input}
                  value={currentKey}
                  onChangeText={setCurrentKey}
                  placeholder="Current Super Key"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry
                />

                <TextInput
                  style={styles.input}
                  value={newKey}
                  onChangeText={setNewKey}
                  placeholder="New Super Key"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry
                />

                <TextInput
                  style={styles.input}
                  value={confirmKey}
                  onChangeText={setConfirmKey}
                  placeholder="Confirm New Super Key"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry
                />

                <View style={styles.formButtons}>
                  <TouchableOpacity
                    style={[styles.formButton, styles.cancelButton]}
                    onPress={() => {
                      setShowChangeKey(false);
                      setCurrentKey("");
                      setNewKey("");
                      setConfirmKey("");
                    }}
                  >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.formButton, styles.saveButton]}
                    onPress={handleChangeKey}
                  >
                    <Text style={styles.saveButtonText}>Save</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Shield size={20} color="#7C3AED" />
              <Text style={styles.sectionTitle}>Security</Text>
            </View>

            <View style={styles.infoBox}>
              <Info size={16} color="#6B7280" />
              <Text style={styles.infoText}>
                Your Super Key is stored locally on your device and never
                leaves it. All encryption happens on-device.
              </Text>
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Info size={20} color="#7C3AED" />
              <Text style={styles.sectionTitle}>About MojiCode</Text>
            </View>

            <View style={styles.aboutBox}>
              <Text style={styles.aboutText}>
                MojiCode transforms your sensitive text into innocent-looking
                emoji strings using your Super Key. Perfect for storing
                passwords in plain sight!
              </Text>
              <Text style={styles.versionText}>Version 1.0.0</Text>
            </View>
          </View>

          <View style={styles.section}>
            <TouchableOpacity
              style={styles.dangerButton}
              onPress={handleClearData}
            >
              <Trash2 size={20} color="#EF4444" />
              <Text style={styles.dangerButtonText}>Clear All Data</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerContent: {
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginTop: 10,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#E9D5FF",
    marginTop: 5,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  section: {
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
  },
  changeKeyButton: {
    backgroundColor: "#7C3AED",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  changeKeyButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  changeKeyForm: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 15,
  },
  input: {
    backgroundColor: "#F3F4F6",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
    color: "#1F2937",
  },
  formButtons: {
    flexDirection: "row",
    gap: 10,
    marginTop: 5,
  },
  formButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  cancelButton: {
    backgroundColor: "#F3F4F6",
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#6B7280",
  },
  saveButton: {
    backgroundColor: "#7C3AED",
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  infoBox: {
    flexDirection: "row",
    backgroundColor: "#EDE9FE",
    borderRadius: 12,
    padding: 15,
    gap: 10,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: "#4B5563",
    lineHeight: 20,
  },
  aboutBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
  },
  aboutText: {
    fontSize: 14,
    color: "#4B5563",
    lineHeight: 20,
    marginBottom: 10,
  },
  versionText: {
    fontSize: 12,
    color: "#9CA3AF",
  },
  dangerButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: "#FEE2E2",
    paddingVertical: 14,
    borderRadius: 12,
  },
  dangerButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#EF4444",
  },
});