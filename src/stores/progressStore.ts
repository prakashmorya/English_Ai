import { create } from "zustand";
import {
  UserProgress,
  DailyActivity,
  Achievement,
  VocabularyWord,
  WeeklyReport,
  SkillScore,
} from "../types/progress";
import { getTodayDate } from "../utils/helpers";
import { Storage } from "../utils/storage";

interface ProgressStore {
  progress: UserProgress | null;
  dailyActivities: DailyActivity[];
  achievements: Achievement[];
  vocabulary: VocabularyWord[];
  weeklyReport: WeeklyReport | null;
  isLoading: boolean;

  loadProgress: () => Promise<void>;
  updateScore: (category: string, score: number) => void;
  addXp: (amount: number) => void;
  addActivity: (activity: Omit<DailyActivity, "date">) => void;
  checkStreak: () => void;
  addVocabulary: (word: VocabularyWord) => void;
  getWeeklyReport: () => void;
  getSkillScores: () => SkillScore[];
}

function getSkillScores(progress: UserProgress): SkillScore[] {
  return [
    {
      name: "Overall",
      score: progress.overallScore,
      change: 2,
      color: "#22c55e",
      icon: "trophy",
    },
    {
      name: "Pronunciation",
      score: progress.pronunciationScore,
      change: 5,
      color: "#3b82f6",
      icon: "mic",
    },
    {
      name: "Grammar",
      score: progress.grammarScore,
      change: 3,
      color: "#d946ef",
      icon: "text",
    },
    {
      name: "Vocabulary",
      score: progress.vocabularyScore,
      change: 8,
      color: "#f97316",
      icon: "book",
    },
    {
      name: "Fluency",
      score: progress.fluencyScore,
      change: 4,
      color: "#06b6d4",
      icon: "chatbubbles",
    },
  ];
}

function createDefaultProgress(userId: string): UserProgress {
  return {
    userId,
    totalSessions: 0,
    totalConversations: 0,
    totalPracticeSentences: 0,
    totalSpeakingTime: 0,
    dailyStreak: 0,
    longestStreak: 0,
    lastActiveDate: "",
    overallScore: 0,
    pronunciationScore: 0,
    grammarScore: 0,
    vocabularyScore: 0,
    fluencyScore: 0,
    level: "beginner",
    xp: 0,
    levelProgress: 0,
  };
}

const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  { id: "first_chat", title: "First Conversation", description: "Have your first AI conversation", icon: "chatbubble", category: "practice", requirement: 1, progress: 0 },
  { id: "streak_3", title: "3-Day Streak", description: "Practice for 3 days in a row", icon: "flame", category: "streak", requirement: 3, progress: 0 },
  { id: "streak_7", title: "Week Warrior", description: "Practice for 7 days in a row", icon: "flame", category: "streak", requirement: 7, progress: 0 },
  { id: "streak_30", title: "Monthly Master", description: "Practice for 30 days in a row", icon: "flame", category: "streak", requirement: 30, progress: 0 },
  { id: "score_80", title: "Pronunciation Pro", description: "Get a pronunciation score of 80+", icon: "mic", category: "score", requirement: 80, progress: 0 },
  { id: "score_90", title: "Almost Native", description: "Get a pronunciation score of 90+", icon: "mic", category: "score", requirement: 90, progress: 0 },
  { id: "sentences_50", title: "Practice Makes Perfect", description: "Complete 50 practice sentences", icon: "text", category: "practice", requirement: 50, progress: 0 },
  { id: "vocab_20", title: "Word Collector", description: "Learn 20 new vocabulary words", icon: "book", category: "vocabulary", requirement: 20, progress: 0 },
  { id: "vocab_50", title: "Vocabulary Builder", description: "Learn 50 new vocabulary words", icon: "book", category: "vocabulary", requirement: 50, progress: 0 },
  { id: "roleplay_5", title: "Role Play Master", description: "Complete 5 role-play scenarios", icon: "people", category: "special", requirement: 5, progress: 0 },
];

export const useProgressStore = create<ProgressStore>((set, get) => ({
  progress: null,
  dailyActivities: [],
  achievements: DEFAULT_ACHIEVEMENTS,
  vocabulary: [],
  weeklyReport: null,
  isLoading: true,

  loadProgress: async () => {
    set({ isLoading: true });
    try {
      const saved = await Storage.getProgress();
      if (saved) {
        const data = saved as { progress: UserProgress; activities: DailyActivity[]; achievements: Achievement[]; vocabulary: VocabularyWord[] };
        set({
          progress: data.progress,
          dailyActivities: data.activities || [],
          achievements: data.achievements || DEFAULT_ACHIEVEMENTS,
          vocabulary: data.vocabulary || [],
          isLoading: false,
        });
      } else {
        set({ isLoading: false });
      }
    } catch {
      set({ isLoading: false });
    }
  },

  updateScore: (category: string, score: number) => {
    const progress = get().progress;
    if (!progress) return;

    const updated = { ...progress };
    switch (category) {
      case "pronunciation":
        updated.pronunciationScore = Math.round((updated.pronunciationScore + score) / 2);
        break;
      case "grammar":
        updated.grammarScore = Math.round((updated.grammarScore + score) / 2);
        break;
      case "vocabulary":
        updated.vocabularyScore = Math.round((updated.vocabularyScore + score) / 2);
        break;
      case "fluency":
        updated.fluencyScore = Math.round((updated.fluencyScore + score) / 2);
        break;
    }
    updated.overallScore = Math.round(
      (updated.pronunciationScore + updated.grammarScore + updated.vocabularyScore + updated.fluencyScore) / 4
    );

    set({ progress: updated });
    Storage.setProgress(get().progress);
  },

  addXp: (amount: number) => {
    const progress = get().progress;
    if (!progress) return;

    const updated = { ...progress, xp: progress.xp + amount };
    const xpForNextLevel = (progress.level === "beginner" ? 500 : progress.level === "intermediate" ? 1000 : 2000);
    updated.levelProgress = Math.min((updated.xp % xpForNextLevel) / xpForNextLevel * 100, 100);

    if (updated.xp >= xpForNextLevel && progress.level === "beginner") {
      updated.level = "intermediate";
    } else if (updated.xp >= xpForNextLevel * 2 && progress.level === "intermediate") {
      updated.level = "advanced";
    }

    set({ progress: updated });
    Storage.setProgress(get().progress);
  },

  addActivity: (activity) => {
    const today = getTodayDate();
    set((state) => {
      const existingIdx = state.dailyActivities.findIndex((a) => a.date === today);
      const newActivity: DailyActivity = { date: today, ...activity };

      const activities = [...state.dailyActivities];
      if (existingIdx >= 0) {
        const existing = activities[existingIdx];
        activities[existingIdx] = {
          ...existing,
          sessionsCount: existing.sessionsCount + activity.sessionsCount,
          speakingTime: existing.speakingTime + activity.speakingTime,
          score: Math.round((existing.score + activity.score) / 2),
          sentencesCompleted: existing.sentencesCompleted + activity.sentencesCompleted,
          xpEarned: existing.xpEarned + activity.xpEarned,
        };
      } else {
        activities.push(newActivity);
      }

      return { dailyActivities: activities };
    });

    const progress = get().progress;
    if (progress) {
      const updated = {
        ...progress,
        totalSessions: progress.totalSessions + activity.sessionsCount,
        totalPracticeSentences: progress.totalPracticeSentences + activity.sentencesCompleted,
        totalSpeakingTime: progress.totalSpeakingTime + activity.speakingTime,
      };
      set({ progress: updated });
      Storage.setProgress(get().progress);
    }
  },

  checkStreak: () => {
    const progress = get().progress;
    if (!progress) return;

    const today = getTodayDate();
    const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];

    if (progress.lastActiveDate === yesterday) {
      const updated = {
        ...progress,
        dailyStreak: progress.dailyStreak + 1,
        longestStreak: Math.max(progress.longestStreak, progress.dailyStreak + 1),
        lastActiveDate: today,
      };
      set({ progress: updated });
      Storage.setProgress(get().progress);
    } else if (progress.lastActiveDate !== today) {
      const updated = {
        ...progress,
        dailyStreak: 1,
        lastActiveDate: today,
        longestStreak: Math.max(progress.longestStreak, 1),
      };
      set({ progress: updated });
      Storage.setProgress(get().progress);
    }
  },

  addVocabulary: (word: VocabularyWord) => {
    set((state) => ({
      vocabulary: [...state.vocabulary, word],
    }));
    Storage.setProgress(get().progress);
  },

  getWeeklyReport: () => {
    const activities = get().dailyActivities;
    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - 7);

    const weekActivities = activities.filter((a) => new Date(a.date) >= weekStart);

    const report: WeeklyReport = {
      weekStart: weekStart.toISOString().split("T")[0],
      weekEnd: now.toISOString().split("T")[0],
      totalSessions: weekActivities.reduce((s, a) => s + a.sessionsCount, 0),
      totalSpeakingTime: weekActivities.reduce((s, a) => s + a.speakingTime, 0),
      averageScore: weekActivities.length > 0
        ? Math.round(weekActivities.reduce((s, a) => s + a.score, 0) / weekActivities.length)
        : 0,
      scoreChange: weekActivities.length > 1
        ? weekActivities[weekActivities.length - 1].score - weekActivities[0].score
        : 0,
      strengths: [],
      weaknesses: [],
      recommendations: [],
      dailyActivities: weekActivities,
    };

    set({ weeklyReport: report });
  },

  getSkillScores: () => {
    const progress = get().progress;
    if (!progress) return [];
    return getSkillScores(progress);
  },
}));
