export interface UserProgress {
  userId: string;
  totalSessions: number;
  totalConversations: number;
  totalPracticeSentences: number;
  totalSpeakingTime: number;
  dailyStreak: number;
  longestStreak: number;
  lastActiveDate: string;
  overallScore: number;
  pronunciationScore: number;
  grammarScore: number;
  vocabularyScore: number;
  fluencyScore: number;
  level: PracticeLevel;
  xp: number;
  levelProgress: number;
}

export type PracticeLevel = "beginner" | "intermediate" | "advanced";

export interface DailyActivity {
  date: string;
  sessionsCount: number;
  speakingTime: number;
  score: number;
  sentencesCompleted: number;
  xpEarned: number;
}

export interface WeeklyReport {
  weekStart: string;
  weekEnd: string;
  totalSessions: number;
  totalSpeakingTime: number;
  averageScore: number;
  scoreChange: number;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  dailyActivities: DailyActivity[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  category: "streak" | "score" | "practice" | "vocabulary" | "special";
  requirement: number;
  progress: number;
}

export interface VocabularyWord {
  word: string;
  definition: string;
  example: string;
  learnedAt: string;
  timesUsed: number;
  confidence: number;
}

export interface SkillScore {
  name: string;
  score: number;
  change: number;
  color: string;
  icon: string;
}
