import { create } from "zustand";
import { GrammarAnalysis, GrammarTip } from "../types/grammar";
import { generateId } from "../utils/helpers";
import { ai } from "../api";

interface GrammarStore {
  currentAnalysis: GrammarAnalysis | null;
  history: GrammarAnalysis[];
  grammarTips: GrammarTip[];
  isProcessing: boolean;
  error: string | null;

  analyzeText: (text: string) => Promise<GrammarAnalysis>;
  loadGrammarTips: () => Promise<void>;
  clearAnalysis: () => void;
  clearError: () => void;
}

const DEFAULT_TIPS: GrammarTip[] = [
  {
    id: "tip_1",
    title: "Subject-Verb Agreement",
    description: "The subject and verb must agree in number (singular/plural).",
    category: "subject_verb_agreement",
    difficulty: "beginner",
    examples: [
      { incorrect: "She go to school.", correct: "She goes to school.", explanation: "Third person singular needs 's'." },
      { incorrect: "They runs fast.", correct: "They run fast.", explanation: "Plural subject needs plural verb." },
    ],
  },
  {
    id: "tip_2",
    title: "Article Usage",
    description: "Use 'a/an' for non-specific things and 'the' for specific things.",
    category: "article",
    difficulty: "beginner",
    examples: [
      { incorrect: "I saw a elephant.", correct: "I saw an elephant.", explanation: "Use 'an' before vowel sounds." },
      { incorrect: "She is best student.", correct: "She is the best student.", explanation: "Use 'the' with superlatives." },
    ],
  },
  {
    id: "tip_3",
    title: "Past Tense vs Present Perfect",
    description: "Use past tense for finished actions and present perfect for experiences.",
    category: "tense",
    difficulty: "intermediate",
    examples: [
      { incorrect: "I have seen him yesterday.", correct: "I saw him yesterday.", explanation: "Use past tense with specific time." },
      { incorrect: "She never visited Paris.", correct: "She has never visited Paris.", explanation: "Use present perfect for experiences." },
    ],
  },
  {
    id: "tip_4",
    title: "Prepositions of Time",
    description: "Use 'in' for months/years, 'on' for days, 'at' for specific times.",
    category: "preposition",
    difficulty: "beginner",
    examples: [
      { incorrect: "I will meet you on Monday at 5pm.", correct: "I will meet you on Monday at 5pm.", explanation: "Correct! 'on' for days, 'at' for times." },
      { incorrect: "She was born in 1990.", correct: "She was born in 1990.", explanation: "Correct! 'in' for years." },
    ],
  },
  {
    id: "tip_5",
    title: "Conditional Sentences",
    description: "Use 'if' clauses to express conditions and results.",
    category: "conjunction",
    difficulty: "advanced",
    examples: [
      { incorrect: "If I will have time, I call you.", correct: "If I have time, I will call you.", explanation: "Use present tense in 'if' clause, future in result." },
      { incorrect: "If I was rich, I would travel.", correct: "If I were rich, I would travel.", explanation: "Use 'were' for unreal situations." },
    ],
  },
];

export const useGrammarStore = create<GrammarStore>((set) => ({
  currentAnalysis: null,
  history: [],
  grammarTips: DEFAULT_TIPS,
  isProcessing: false,
  error: null,

  analyzeText: async (text: string) => {
    set({ isProcessing: true, error: null });
    try {
      const analysis = await ai.correctGrammar(text);
      set((state) => ({
        currentAnalysis: analysis,
        history: [analysis, ...state.history].slice(0, 50),
        isProcessing: false,
      }));
      return analysis;
    } catch (err) {
      const fallback: GrammarAnalysis = {
        original: text,
        corrected: text,
        mistakes: [],
        explanation: "Could not analyze grammar at this time.",
        suggestions: ["Check your connection and try again."],
        score: 100,
      };
      set({ currentAnalysis: fallback, isProcessing: false });
      return fallback;
    }
  },

  loadGrammarTips: async () => {
    // Tips are loaded from defaults
  },

  clearAnalysis: () => set({ currentAnalysis: null }),
  clearError: () => set({ error: null }),
}));
