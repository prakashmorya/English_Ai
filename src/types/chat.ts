export type MessageRole = "user" | "assistant" | "system";

export type MessageType = "text" | "voice" | "feedback";

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  type: MessageType;
  timestamp: string;
  audioUri?: string;
  pronunciationScore?: number;
  feedback?: PronunciationFeedback;
  isPlaying?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  startedAt: string;
  lastMessageAt: string;
  messageCount: number;
  isPremium: boolean;
}

export interface PronunciationFeedback {
  score: number;
  fluency: number;
  accuracy: number;
  completeness: number;
  mistakes: WordMistake[];
  suggestions: string[];
}

export interface WordMistake {
  word: string;
  expected: string;
  type: "mispronunciation" | "omission" | "addition" | "substitution";
  position: number;
}

export interface ChatState {
  conversations: Conversation[];
  activeConversation: Conversation | null;
  isRecording: boolean;
  isProcessing: boolean;
  error: string | null;
}

export interface VoiceState {
  isListening: boolean;
  transcript: string;
  partialTranscript: string;
  isSpeaking: boolean;
  hasPermission: boolean;
}
