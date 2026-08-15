import AsyncStorage from "@react-native-async-storage/async-storage";
import { Conversation } from "../types/chat";

const KEY = "@ai_chat_conversations_v1";

export async function loadConversations(): Promise<Conversation[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    throw new Error("STORAGE_READ_FAILED");
  }
}

export async function saveConversations(conversations: Conversation[]) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(conversations));
  } catch {
    throw new Error("STORAGE_WRITE_FAILED");
  }
}

export async function clearConversations() {
  try {
    await AsyncStorage.removeItem(KEY);
  } catch {
    throw new Error("STORAGE_CLEAR_FAILED");
  }
}