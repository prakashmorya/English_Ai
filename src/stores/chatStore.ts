import { create } from "zustand";
import { Conversation, ChatMessage, PronunciationFeedback } from "../types/chat";
import { generateId, formatDate } from "../utils/helpers";
import { Storage } from "../utils/storage";
import { ai } from "../api";

interface ChatStore {
  conversations: Conversation[];
  activeConversation: Conversation | null;
  isProcessing: boolean;
  error: string | null;

  createConversation: (title?: string) => string;
  sendMessage: (content: string, type?: "text" | "voice") => Promise<void>;
  sendAudioMessage: (audioUri: string, transcript: string) => Promise<void>;
  loadConversations: () => Promise<void>;
  setActiveConversation: (id: string) => void;
  deleteConversation: (id: string) => Promise<void>;
  clearError: () => void;
  getConversationById: (id: string) => Conversation | undefined;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  conversations: [],
  activeConversation: null,
  isProcessing: false,
  error: null,

  createConversation: (title = "New Conversation") => {
    const id = generateId();
    const newConversation: Conversation = {
      id,
      title,
      messages: [],
      startedAt: formatDate(new Date()),
      lastMessageAt: formatDate(new Date()),
      messageCount: 0,
      isPremium: false,
    };
    set((state) => ({
      conversations: [newConversation, ...state.conversations],
      activeConversation: newConversation,
    }));
    return id;
  },

  sendMessage: async (content: string, type: "text" | "voice" = "text") => {
    set({ isProcessing: true, error: null });
    try {
      let conversation = get().activeConversation;
      if (!conversation) {
        const id = get().createConversation();
        conversation = get().conversations.find((c) => c.id === id) || null;
      }
      if (!conversation) return;

      const userMessage: ChatMessage = {
        id: generateId(),
        role: "user",
        content,
        type,
        timestamp: formatDate(new Date()),
      };

      const updatedMessages = [...conversation.messages, userMessage];

      const messagesForAI = updatedMessages.map((m) => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: m.content,
      }));

      const aiResponse = await ai.chat(messagesForAI);

      const assistantMessage: ChatMessage = {
        id: generateId(),
        role: "assistant",
        content: aiResponse,
        type: "text",
        timestamp: formatDate(new Date()),
      };

      const finalMessages = [...updatedMessages, assistantMessage];
      const updatedConversation: Conversation = {
        ...conversation,
        messages: finalMessages,
        lastMessageAt: formatDate(new Date()),
        messageCount: finalMessages.length,
      };

      set((state) => ({
        conversations: state.conversations.map((c) =>
          c.id === updatedConversation.id ? updatedConversation : c
        ),
        activeConversation: updatedConversation,
        isProcessing: false,
      }));

      await Storage.setConversations(get().conversations);
    } catch (err) {
      set({ error: "Failed to send message. Check your connection.", isProcessing: false });
    }
  },

  sendAudioMessage: async (audioUri: string, transcript: string) => {
    set({ isProcessing: true, error: null });
    try {
      let conversation = get().activeConversation;
      if (!conversation) {
        const id = get().createConversation();
        conversation = get().conversations.find((c) => c.id === id) || null;
      }
      if (!conversation) return;

      const userMessage: ChatMessage = {
        id: generateId(),
        role: "user",
        content: transcript,
        type: "voice",
        timestamp: formatDate(new Date()),
        audioUri,
      };

      const updatedMessages = [...conversation.messages, userMessage];
      const messagesForAI = updatedMessages.map((m) => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: m.content,
      }));

      const [aiResponse, pronunciationFeedback] = await Promise.all([
        ai.chat(messagesForAI),
        ai.analyzePronunciation(transcript, transcript).catch(() => undefined),
      ]);

      const assistantMessage: ChatMessage = {
        id: generateId(),
        role: "assistant",
        content: aiResponse,
        type: "voice",
        timestamp: formatDate(new Date()),
        pronunciationScore: pronunciationFeedback?.score,
        feedback: pronunciationFeedback,
      };

      const finalMessages = [...updatedMessages, assistantMessage];
      const updatedConversation: Conversation = {
        ...conversation,
        messages: finalMessages,
        lastMessageAt: formatDate(new Date()),
        messageCount: finalMessages.length,
      };

      set((state) => ({
        conversations: state.conversations.map((c) =>
          c.id === updatedConversation.id ? updatedConversation : c
        ),
        activeConversation: updatedConversation,
        isProcessing: false,
      }));

      await Storage.setConversations(get().conversations);
    } catch (err) {
      set({ error: "Failed to process audio message.", isProcessing: false });
    }
  },

  loadConversations: async () => {
    try {
      const saved = await Storage.getConversations();
      if (saved) {
        set({ conversations: saved as Conversation[] });
      }
    } catch {
      // ignore
    }
  },

  setActiveConversation: (id: string) => {
    const conversation = get().conversations.find((c) => c.id === id);
    if (conversation) {
      set({ activeConversation: conversation });
    }
  },

  deleteConversation: async (id: string) => {
    set((state) => ({
      conversations: state.conversations.filter((c) => c.id !== id),
      activeConversation:
        state.activeConversation?.id === id ? null : state.activeConversation,
    }));
    await Storage.setConversations(get().conversations);
  },

  clearError: () => set({ error: null }),

  getConversationById: (id: string) => {
    return get().conversations.find((c) => c.id === id);
  },
}));
