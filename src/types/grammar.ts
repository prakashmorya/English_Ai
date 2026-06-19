export interface GrammarAnalysis {
  original: string;
  corrected: string;
  mistakes: GrammarMistake[];
  explanation: string;
  suggestions: string[];
  score: number;
}

export interface GrammarMistake {
  word: string;
  correction: string;
  type: GrammarMistakeType;
  explanation: string;
  position: number;
  length: number;
}

export type GrammarMistakeType =
  | "tense"
  | "article"
  | "preposition"
  | "subject_verb_agreement"
  | "word_order"
  | "pluralization"
  | "pronoun"
  | "conjunction"
  | "modifier"
  | "punctuation"
  | "spelling"
  | "other";

export interface GrammarTip {
  id: string;
  title: string;
  description: string;
  category: GrammarMistakeType;
  examples: GrammarExample[];
  difficulty: PracticeLevel;
}

export interface GrammarExample {
  incorrect: string;
  correct: string;
  explanation: string;
}

export type PracticeLevel = "beginner" | "intermediate" | "advanced";
