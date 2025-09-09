import React, { useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import createContextHook from "@nkzw/create-context-hook";

interface HistoryItem {
  id: string;
  input: string;
  output: string;
  isEncrypted: boolean;
  timestamp: number;
}

interface SuperKeyContextType {
  superKey: string | null;
  setSuperKey: (key: string) => void;
  history: HistoryItem[];
  addToHistory: (item: HistoryItem) => void;
  removeFromHistory: (id: string) => void;
  clearHistory: () => void;
  isLoading: boolean;
}

const SUPER_KEY_STORAGE = "@mojicode_super_key";
const HISTORY_STORAGE = "@mojicode_history";

export const [SuperKeyProvider, useSuperKey] = createContextHook(() => {
  const [superKey, setSuperKeyState] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [storedKey, storedHistory] = await Promise.all([
        AsyncStorage.getItem(SUPER_KEY_STORAGE),
        AsyncStorage.getItem(HISTORY_STORAGE),
      ]);

      if (storedKey) {
        setSuperKeyState(storedKey);
      }

      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const setSuperKey = async (key: string) => {
    try {
      await AsyncStorage.setItem(SUPER_KEY_STORAGE, key);
      setSuperKeyState(key);
    } catch (error) {
      console.error("Error saving super key:", error);
    }
  };

  const addToHistory = async (item: HistoryItem) => {
    try {
      const updatedHistory = [item, ...history].slice(0, 50);
      setHistory(updatedHistory);
      await AsyncStorage.setItem(HISTORY_STORAGE, JSON.stringify(updatedHistory));
    } catch (error) {
      console.error("Error adding to history:", error);
    }
  };

  const removeFromHistory = async (id: string) => {
    try {
      const updatedHistory = history.filter((item) => item.id !== id);
      setHistory(updatedHistory);
      await AsyncStorage.setItem(HISTORY_STORAGE, JSON.stringify(updatedHistory));
    } catch (error) {
      console.error("Error removing from history:", error);
    }
  };

  const clearHistory = async () => {
    try {
      setHistory([]);
      await AsyncStorage.removeItem(HISTORY_STORAGE);
    } catch (error) {
      console.error("Error clearing history:", error);
    }
  };

  return {
    superKey,
    setSuperKey,
    history,
    addToHistory,
    removeFromHistory,
    clearHistory,
    isLoading,
  };
});