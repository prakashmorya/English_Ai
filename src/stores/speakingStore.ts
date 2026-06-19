import { create } from "zustand";
import {
  DailyChallenge,
  PracticeSentence,
  PronunciationResult,
  PracticeLevel,
} from "../types/speaking";
import { generateId, getTodayDate } from "../utils/helpers";
import { Storage } from "../utils/storage";
import { ai } from "../api";

interface SpeakingStore {
  dailyChallenges: DailyChallenge[];
  currentChallenge: DailyChallenge | null;
  practiceHistory: PronunciationResult[];
  isProcessing: boolean;
  error: string | null;

  loadDailyChallenge: (level: PracticeLevel) => Promise<void>;
  analyzePronunciation: (
    spokenText: string,
    targetText: string,
    sentenceId: string
  ) => Promise<PronunciationResult>;
  completeChallenge: (challengeId: string, score: number) => Promise<void>;
  loadPracticeHistory: () => Promise<void>;
  getTodaysChallenge: () => DailyChallenge | undefined;
  clearError: () => void;
}

const DEFAULT_SENTENCES: Record<PracticeLevel, PracticeSentence[]> = {
  beginner: [
    { id: "b1", text: "Hello, how are you today?", difficulty: 1, vocabulary: ["hello", "how"], grammarPoints: ["greetings"] },
    { id: "b2", text: "My name is John and I am from America.", difficulty: 1, vocabulary: ["name", "from"], grammarPoints: ["introductions"] },
    { id: "b3", text: "I like to read books in my free time.", difficulty: 2, vocabulary: ["like", "read", "books"], grammarPoints: ["present simple"] },
    { id: "b4", text: "Can you help me find the train station?", difficulty: 2, vocabulary: ["help", "find", "station"], grammarPoints: ["questions"] },
    { id: "b5", text: "The weather is very nice today.", difficulty: 1, vocabulary: ["weather", "nice"], grammarPoints: ["present simple"] },
  ],
  intermediate: [
    { id: "i1", text: "I have been studying English for three years now.", difficulty: 3, vocabulary: ["studying", "years"], grammarPoints: ["present perfect continuous"] },
    { id: "i2", text: "If I had more time, I would travel around the world.", difficulty: 4, vocabulary: ["travel", "world"], grammarPoints: ["conditional"] },
    { id: "i3", text: "The company where I work is expanding internationally.", difficulty: 3, vocabulary: ["company", "expanding", "internationally"], grammarPoints: ["relative clauses"] },
    { id: "i4", text: "She suggested that we should postpone the meeting.", difficulty: 4, vocabulary: ["suggested", "postpone"], grammarPoints: ["subjunctive"] },
    { id: "i5", text: "Despite the heavy rain, they decided to go hiking.", difficulty: 4, vocabulary: ["despite", "heavy", "decided"], grammarPoints: ["contrast clauses"] },
  ],
  advanced: [
    { id: "a1", text: "The government's controversial policy has sparked widespread debate among economists.", difficulty: 5, vocabulary: ["controversial", "policy", "sparked", "widespread"], grammarPoints: ["present perfect"] },
    { id: "a2", text: "Had we known about the complications beforehand, we would have reconsidered our approach.", difficulty: 5, vocabulary: ["complications", "beforehand", "reconsidered"], grammarPoints: ["past perfect conditional"] },
    { id: "a3", text: "Not only does she speak three languages fluently, but she also writes professionally.", difficulty: 5, vocabulary: ["fluently", "professionally"], grammarPoints: ["inversion"] },
    { id: "a4", text: "The phenomenon, which has been studied extensively, remains poorly understood.", difficulty: 5, vocabulary: ["phenomenon", "extensively", "poorly"], grammarPoints: ["non-defining relative clauses"] },
    { id: "a5", text: "Were it not for her unwavering determination, the project would have failed.", difficulty: 5, vocabulary: ["unwavering", "determination"], grammarPoints: ["inverted conditionals"] },
  ],
};

export const useSpeakingStore = create<SpeakingStore>((set, get) => ({
  dailyChallenges: [],
  currentChallenge: null,
  practiceHistory: [],
  isProcessing: false,
  error: null,

  loadDailyChallenge: async (level: PracticeLevel) => {
    set({ isProcessing: true, error: null });
    try {
      const today = getTodayDate();
      const existing = get().dailyChallenges.find(
        (c) => c.date === today && c.level === level
      );

      if (existing) {
        set({ currentChallenge: existing, isProcessing: false });
        return;
      }

      let sentences = DEFAULT_SENTENCES[level];
      let topic = "Daily Practice";

      try {
        const challenge = await ai.generateDailyChallenge(level);
        if (challenge.sentences && challenge.sentences.length > 0) {
          sentences = challenge.sentences.map((text, i) => ({
            id: `${level}_${today}_${i}`,
            text,
            difficulty: level === "beginner" ? 1 : level === "intermediate" ? 3 : 5,
            vocabulary: [],
            grammarPoints: [],
          }));
          topic = challenge.topic;
        }
      } catch {
        // Use default sentences
      }

      const newChallenge: DailyChallenge = {
        id: `${level}_${today}`,
        title: topic,
        description: `Practice ${level} level English speaking`,
        level,
        category: "daily",
        sentences: sentences.slice(0, 5),
        completed: false,
        date: today,
        xpReward: 50,
      };

      set((state) => ({
        dailyChallenges: [...state.dailyChallenges, newChallenge],
        currentChallenge: newChallenge,
        isProcessing: false,
      }));

      await Storage.set("daily_challenges", get().dailyChallenges);
    } catch (err) {
      set({ error: "Failed to load daily challenge.", isProcessing: false });
    }
  },

  analyzePronunciation: async (
    spokenText: string,
    targetText: string,
    sentenceId: string
  ) => {
    set({ isProcessing: true, error: null });
    try {
      const feedback = await ai.analyzePronunciation(spokenText, targetText);

      const result: PronunciationResult = {
        sentenceId,
        spokenText,
        targetText,
        score: feedback.score || 50,
        wordScores: [],
        mistakes: feedback.mistakes || [],
        feedback:
          feedback.suggestions?.join(" ") || "Keep practicing!",
        duration: 0,
        timestamp: new Date().toISOString(),
      };

      set((state) => ({
        practiceHistory: [result, ...state.practiceHistory],
        isProcessing: false,
      }));

      await Storage.set("practice_history", get().practiceHistory);
      return result;
    } catch (err) {
      const fallbackResult: PronunciationResult = {
        sentenceId,
        spokenText,
        targetText,
        score: 60,
        wordScores: [],
        mistakes: [],
        feedback: "Practice the sentence again for better results.",
        duration: 0,
        timestamp: new Date().toISOString(),
      };
      set({ isProcessing: false, error: null });
      return fallbackResult;
    }
  },

  completeChallenge: async (challengeId: string, score: number) => {
    set((state) => ({
      dailyChallenges: state.dailyChallenges.map((c) =>
        c.id === challengeId ? { ...c, completed: true, score } : c
      ),
      currentChallenge:
        state.currentChallenge?.id === challengeId
          ? { ...state.currentChallenge, completed: true, score }
          : state.currentChallenge,
    }));
    await Storage.set("daily_challenges", get().dailyChallenges);
  },

  loadPracticeHistory: async () => {
    try {
      const saved = await Storage.get("practice_history");
      if (saved) {
        set({ practiceHistory: saved as PronunciationResult[] });
      }
    } catch {
      // ignore
    }
  },

  getTodaysChallenge: () => {
    const today = getTodayDate();
    return get().dailyChallenges.find((c) => c.date === today);
  },

  clearError: () => set({ error: null }),
}));
