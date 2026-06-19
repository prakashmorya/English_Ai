import { create } from "zustand";
import {
  RolePlayScenario,
  RolePlayScenarioDetail,
  RolePlaySession,
  RolePlayMessage,
} from "../types/roleplay";
import { generateId, formatDate } from "../utils/helpers";
import { ollama } from "../api/ollama";
import { ROLEPLAY_SCENARIOS } from "../utils/constants";
import { Storage } from "../utils/storage";

interface RolePlayStore {
  scenarios: RolePlayScenarioDetail[];
  activeSession: RolePlaySession | null;
  sessions: RolePlaySession[];
  isProcessing: boolean;
  error: string | null;

  startSession: (scenarioId: RolePlayScenario) => void;
  sendMessage: (content: string) => Promise<void>;
  completeSession: () => void;
  loadSessions: () => Promise<void>;
  getScenarioDetail: (id: RolePlayScenario) => RolePlayScenarioDetail;
  clearError: () => void;
}

const SYSTEM_MESSAGES: Record<RolePlayScenario, string[]> = {
  job_interview: [
    "Welcome to the job interview. Please introduce yourself.",
    "What are your greatest strengths?",
    "Tell me about a challenge you faced at work.",
    "Where do you see yourself in 5 years?",
    "Why do you want to work here?",
    "Do you have any questions for me?",
    "Thank you for coming. We'll be in touch.",
  ],
  hotel_booking: [
    "Welcome to Grand Hotel. How can I help you?",
    "What type of room would you like?",
    "How many nights will you be staying?",
    "Would you like breakfast included?",
    "Your reservation is confirmed. Check-in is at 3 PM.",
  ],
  restaurant: [
    "Welcome to our restaurant. Table for how many?",
    "Here is the menu. Can I start you with drinks?",
    "Are you ready to order?",
    "How would you like your steak cooked?",
    "Would you like to see the dessert menu?",
  ],
  travel: [
    "Welcome to City Travel Agency. How can I assist you?",
    "What destinations are you interested in?",
    "When are you planning to travel?",
    "What's your budget for this trip?",
    "Here are some recommendations for you.",
  ],
  business_meeting: [
    "Good morning everyone. Let's start the meeting.",
    "First, let's review the quarterly results.",
    "What are your thoughts on the new proposal?",
    "Let's discuss the timeline for this project.",
    "Let's wrap up and set action items.",
  ],
  daily_life: [
    "Hi there! How's your day going?",
    "What do you like to do in your free time?",
    "Have you seen any good movies lately?",
    "What's your favorite place to visit?",
    "It was great talking to you! Let's catch up again!",
  ],
};

export const useRolePlayStore = create<RolePlayStore>((set, get) => ({
  scenarios: Object.values(ROLEPLAY_SCENARIOS) as RolePlayScenarioDetail[],
  activeSession: null,
  sessions: [],
  isProcessing: false,
  error: null,

  getScenarioDetail: (id: RolePlayScenario) => {
    return ROLEPLAY_SCENARIOS[id] as RolePlayScenarioDetail || ROLEPLAY_SCENARIOS.daily_life as RolePlayScenarioDetail;
  },

  startSession: (scenarioId: RolePlayScenario) => {
    const scenario = ROLEPLAY_SCENARIOS[scenarioId];
    const systemMessages = SYSTEM_MESSAGES[scenarioId] || [];
    const messages: RolePlayMessage[] = [
      {
        id: generateId(),
        role: "system",
        content: `Starting ${scenario.title} role play. ${scenario.description}`,
        expectedResponse: undefined,
        hints: scenario.tips,
      },
      {
        id: generateId(),
        role: "ai",
        content: systemMessages[0] || "Let's begin the conversation.",
        expectedResponse: undefined,
        hints: scenario.keyPhrases,
      },
    ];

    const session: RolePlaySession = {
      scenarioId,
      currentStep: 0,
      totalSteps: systemMessages.length,
      messages,
      score: 0,
      completedSteps: 0,
      isComplete: false,
      startedAt: formatDate(new Date()),
    };

    set({ activeSession: session });
  },

  sendMessage: async (content: string) => {
    set({ isProcessing: true, error: null });
    try {
      const session = get().activeSession;
      if (!session) return;

      const scenario = ROLEPLAY_SCENARIOS[session.scenarioId];
      const systemMessages = SYSTEM_MESSAGES[session.scenarioId] || [];

      const userMessage: RolePlayMessage = {
        id: generateId(),
        role: "user",
        content,
      };

      const history = [...session.messages, userMessage].map((m) => ({
        role: m.role === "ai" ? "assistant" : m.role === "user" ? "user" : "system",
        content: m.content,
      }));

      const result = await ollama.generateRolePlayResponse(
        scenario.title,
        session.currentStep,
        content,
        history
      );

      const nextStep = session.currentStep + 1;
      const isLastStep = nextStep >= session.totalSteps - 1;
      const nextAiMessage = isLastStep
        ? systemMessages[session.totalSteps - 1]
        : systemMessages[nextStep];

      const aiMessage: RolePlayMessage = {
        id: generateId(),
        role: "ai",
        content: result.response || nextAiMessage || "Please continue.",
        expectedResponse: undefined,
        hints: scenario.keyPhrases,
        feedback: result.feedback,
        score: result.score,
      };

      const updatedMessages = [...session.messages, userMessage, aiMessage];
      const updatedSession: RolePlaySession = {
        ...session,
        messages: updatedMessages,
        currentStep: nextStep,
        completedSteps: session.completedSteps + 1,
        score: Math.round((session.score + (result.score || 70)) / 2),
        isComplete: isLastStep,
        completedAt: isLastStep ? formatDate(new Date()) : undefined,
      };

      set({ activeSession: updatedSession, isProcessing: false });
    } catch (err) {
      const session = get().activeSession;
      if (session) {
        const fallbackMessage: RolePlayMessage = {
          id: generateId(),
          role: "ai",
          content: "Please continue with the conversation.",
          feedback: "Good effort! Try using more complete sentences.",
          score: 70,
        };

        const updatedSession: RolePlaySession = {
          ...session,
          messages: [...session.messages, fallbackMessage],
          currentStep: session.currentStep + 1,
        };

        set({ activeSession: updatedSession, isProcessing: false });
      }
    }
  },

  completeSession: () => {
    const session = get().activeSession;
    if (session) {
      const completed: RolePlaySession = {
        ...session,
        isComplete: true,
        completedAt: formatDate(new Date()),
      };
      set((state) => ({
        activeSession: completed,
        sessions: [...state.sessions, completed],
      }));
      Storage.set("roleplay_sessions", get().sessions);
    }
  },

  loadSessions: async () => {
    try {
      const saved = await Storage.get("roleplay_sessions");
      if (saved) {
        set({ sessions: saved as RolePlaySession[] });
      }
    } catch {
      // ignore
    }
  },

  clearError: () => set({ error: null }),
}));
