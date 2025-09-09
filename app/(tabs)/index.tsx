import React, { useState, useEffect, useRef } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Alert,
} from "react-native";
import * as Clipboard from 'expo-clipboard';
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { ArrowDownUp, Copy, Sparkles, Shield } from "lucide-react-native";
import { useSuperKey } from "@/providers/SuperKeyProvider";
import { encryptToEmoji, decryptFromEmoji } from "@/utils/mojicode";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";

export default function EncryptScreen() {
  const { superKey, addToHistory, isLoading } = useSuperKey();
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isEncryptMode, setIsEncryptMode] = useState(true);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!isLoading && !superKey) {
      router.replace("/onboarding" as any);
    }
  }, [superKey, isLoading]);

  const handleConvert = () => {
    if (!input.trim() || !superKey) return;

    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    try {
      let result = "";
      if (isEncryptMode) {
        result = encryptToEmoji(input, superKey);
      } else {
        result = decryptFromEmoji(input, superKey);
      }
      
      setOutput(result);
      
      addToHistory({
        id: Date.now().toString(),
        input,
        output: result,
        isEncrypted: isEncryptMode,
        timestamp: Date.now(),
      });

      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 0.95,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();

      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } catch (error) {
      Alert.alert("Error", "Failed to process. Please check your input and Super Key.");
    }
  };

  const handleCopy = async () => {
    if (output) {
      await Clipboard.setStringAsync(output);
      if (Platform.OS !== 'web') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      Alert.alert("Copied!", "Result copied to clipboard");
    }
  };

  const toggleMode = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    setIsEncryptMode(!isEncryptMode);
    setInput("");
    setOutput("");
    fadeAnim.setValue(0);
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Shield size={48} color="#7C3AED" />
          <Text style={styles.loadingText}>Loading MojiCode...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={["#7C3AED", "#A78BFA"]}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <Shield size={32} color="#FFFFFF" />
          <Text style={styles.headerTitle}>MojiCode</Text>
          <Text style={styles.headerSubtitle}>Your Emoji Password Vault</Text>
        </View>
      </LinearGradient>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.content}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <TouchableOpacity style={styles.modeToggle} onPress={toggleMode}>
            <View style={styles.modeToggleContent}>
              <Text style={styles.modeText}>
                {isEncryptMode ? "🔐 Encrypt Mode" : "🔓 Decrypt Mode"}
              </Text>
              <ArrowDownUp size={20} color="#7C3AED" />
            </View>
          </TouchableOpacity>

          <View style={styles.inputSection}>
            <Text style={styles.label}>
              {isEncryptMode ? "Enter Text to Encrypt" : "Enter Emojis to Decrypt"}
            </Text>
            <TextInput
              style={styles.input}
              value={input}
              onChangeText={setInput}
              placeholder={
                isEncryptMode
                  ? "e.g., MySecretPassword123"
                  : "e.g., 😍🍑🖤🥥😛..."
              }
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <TouchableOpacity
              style={[
                styles.convertButton,
                !input.trim() && styles.convertButtonDisabled,
              ]}
              onPress={handleConvert}
              disabled={!input.trim()}
            >
              <LinearGradient
                colors={
                  input.trim()
                    ? ["#FCD34D", "#F59E0B"]
                    : ["#E5E7EB", "#D1D5DB"]
                }
                style={styles.convertButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Sparkles size={24} color="#FFFFFF" />
                <Text style={styles.convertButtonText}>
                  {isEncryptMode ? "Encrypt" : "Decrypt"}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>

          {output ? (
            <Animated.View
              style={[styles.outputSection, { opacity: fadeAnim }]}
            >
              <View style={styles.outputHeader}>
                <Text style={styles.label}>Result</Text>
                <TouchableOpacity
                  style={styles.copyButton}
                  onPress={handleCopy}
                >
                  <Copy size={20} color="#7C3AED" />
                  <Text style={styles.copyButtonText}>Copy</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.outputBox}>
                <Text style={styles.outputText} selectable>
                  {output}
                </Text>
              </View>
            </Animated.View>
          ) : null}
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
  modeToggle: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  modeToggleContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  modeText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
  },
  inputSection: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 10,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 15,
    fontSize: 16,
    minHeight: 120,
    borderWidth: 2,
    borderColor: "#E5E7EB",
    color: "#1F2937",
  },
  convertButton: {
    marginBottom: 20,
  },
  convertButtonDisabled: {
    opacity: 0.5,
  },
  convertButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 15,
    gap: 10,
  },
  convertButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  outputSection: {
    marginTop: 10,
  },
  outputHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  copyButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#EDE9FE",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  copyButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#7C3AED",
  },
  outputBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 15,
    borderWidth: 2,
    borderColor: "#7C3AED",
  },
  outputText: {
    fontSize: 18,
    color: "#1F2937",
    lineHeight: 28,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
  loadingText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#7C3AED",
  },
});