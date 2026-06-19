export type PracticeLevel = "beginner" | "intermediate" | "advanced";

export type PracticeCategory = "daily" | "vocabulary" | "grammar" | "pronunciation";

export type RolePlayScenario =
  | "job_interview"
  | "hotel_booking"
  | "restaurant"
  | "travel"
  | "business_meeting"
  | "daily_life";

export interface DailyChallenge {
  id: string;
  title: string;
  description: string;
  level: PracticeLevel;
  category: PracticeCategory;
  sentences: PracticeSentence[];
  completed: boolean;
  score?: number;
  date: string;
  xpReward: number;
}

export interface PracticeSentence {
  id: string;
  text: string;
  translation?: string;
  difficulty: number;
  vocabulary: string[];
  grammarPoints: string[];
}

export interface PronunciationResult {
  sentenceId: string;
  spokenText: string;
  targetText: string;
  score: number;
  wordScores: WordScore[];
  mistakes: WordMistake[];
  feedback: string;
  duration: number;
  timestamp: string;
}

export interface WordScore {
  word: string;
  score: number;
  isCorrect: boolean;
  confidence: number;
}

export interface WordMistake {
  word: string;
  expected: string;
  type: "mispronunciation" | "omission" | "addition" | "substitution";
  position: number;
}

export interface RolePlayState {
  scenario: RolePlayScenario | null;
  messages: ChatMessage[];
  currentStep: number;
  totalSteps: number;
  score: number;
  isComplete: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "ai" | "system";
  content: string;
  timestamp: string;
  feedback?: string;
}
