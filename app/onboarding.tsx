import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Shield, Key, ArrowRight } from "lucide-react-native";
import { useSuperKey } from "@/providers/SuperKeyProvider";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";

export default function OnboardingScreen() {
  const { setSuperKey } = useSuperKey();
  const [key, setKey] = useState("");
  const [confirmKey, setConfirmKey] = useState("");

  const handleSetup = () => {
    if (key.length < 4) {
      Alert.alert("Error", "Super Key must be at least 4 characters");
      return;
    }

    if (key !== confirmKey) {
      Alert.alert("Error", "Super Keys don't match");
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSuperKey(key);
    router.replace("/(tabs)");
  };

  return (
    <LinearGradient
      colors={["#7C3AED", "#A78BFA", "#FCD34D"]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.content}
      >
        <View style={styles.header}>
          <Shield size={80} color="#FFFFFF" />
          <Text style={styles.title}>Welcome to MojiCode</Text>
          <Text style={styles.subtitle}>
            Transform your passwords into innocent-looking emojis
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <View style={styles.inputHeader}>
              <Key size={20} color="#7C3AED" />
              <Text style={styles.inputLabel}>Create Your Super Key</Text>
            </View>
            <TextInput
              style={styles.input}
              value={key}
              onChangeText={setKey}
              placeholder="Enter your Super Key"
              placeholderTextColor="#9CA3AF"
              secureTextEntry
            />
            <Text style={styles.inputHint}>
              This is your master password. Remember it well!
            </Text>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Confirm Super Key</Text>
            <TextInput
              style={styles.input}
              value={confirmKey}
              onChangeText={setConfirmKey}
              placeholder="Re-enter your Super Key"
              placeholderTextColor="#9CA3AF"
              secureTextEntry
            />
          </View>

          <TouchableOpacity
            style={[
              styles.setupButton,
              (!key || !confirmKey) && styles.setupButtonDisabled,
            ]}
            onPress={handleSetup}
            disabled={!key || !confirmKey}
          >
            <Text style={styles.setupButtonText}>Get Started</Text>
            <ArrowRight size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.features}>
          <Text style={styles.featuresTitle}>How it works:</Text>
          <View style={styles.featureItem}>
            <Text style={styles.featureEmoji}>🔐</Text>
            <Text style={styles.featureText}>
              Set one Super Key to rule them all
            </Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureEmoji}>😍</Text>
            <Text style={styles.featureText}>
              Convert passwords to emoji strings
            </Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureEmoji}>📝</Text>
            <Text style={styles.featureText}>
              Store emojis anywhere - they look harmless!
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginTop: 20,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: "#E9D5FF",
    textAlign: "center",
    paddingHorizontal: 20,
  },
  form: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: 20,
    padding: 20,
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
  },
  input: {
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: "#1F2937",
  },
  inputHint: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 6,
  },
  setupButton: {
    backgroundColor: "#7C3AED",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 10,
  },
  setupButtonDisabled: {
    backgroundColor: "#D1D5DB",
  },
  setupButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  features: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 20,
    padding: 20,
  },
  featuresTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FFFFFF",
    marginBottom: 15,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  featureEmoji: {
    fontSize: 24,
  },
  featureText: {
    fontSize: 16,
    color: "#FFFFFF",
    flex: 1,
  },
});