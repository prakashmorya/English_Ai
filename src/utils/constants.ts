export const APP_NAME = "AI English Speaking Coach";
export const APP_VERSION = "1.0.0";

export const STORAGE_KEYS = {
  USER: "@ai_coach_user",
  AUTH_TOKEN: "@ai_coach_auth_token",
  CONVERSATIONS: "@ai_coach_conversations",
  PROGRESS: "@ai_coach_progress",
  SETTINGS: "@ai_coach_settings",
  ONBOARDING_DONE: "@ai_coach_onboarding_done",
  DAILY_STREAK: "@ai_coach_daily_streak",
  CACHED_RESPONSES: "@ai_coach_cache",
};

export const API_ENDPOINTS = {
  OLLAMA_CHAT: "/api/chat",
  OLLAMA_GENERATE: "/api/generate",
  OPENAI_CHAT: "/v1/chat/completions",
  OPENAI_TRANSCRIPTIONS: "/v1/audio/transcriptions",
  WHISPER_TRANSCRIBE: "/inference",
  TTS_GENERATE: "/api/tts",
};

export const FREE_TIER_LIMITS = {
  MAX_CONVERSATIONS_PER_DAY: 5,
  MAX_PRACTICE_SENTENCES_PER_DAY: 10,
  MAX_ROLEPLAY_SESSIONS_PER_DAY: 2,
};

export const SCORING = {
  EXCELLENT: 90,
  GOOD: 75,
  FAIR: 60,
  POOR: 40,
};

export const XP_REWARDS = {
  CHAT_MESSAGE: 10,
  PRONUNCIATION_PRACTICE: 20,
  DAILY_CHALLENGE: 50,
  ROLEPLAY_COMPLETE: 100,
  STREAK_BONUS: 25,
  GRAMMAR_EXERCISE: 15,
  LOGIN_BONUS: 5,
};

export const ROLEPLAY_SCENARIOS = {
  job_interview: {
    id: "job_interview",
    title: "Job Interview",
    description: "Practice answering common interview questions with confidence.",
    icon: "briefcase",
    level: "intermediate",
    duration: "10 min",
    steps: 8,
    isPremium: false,
    objectives: [
      "Introduce yourself professionally",
      "Answer common interview questions",
      "Discuss your experience and skills",
      "Ask questions to the interviewer",
    ],
    keyPhrases: [
      "I have experience in...",
      "My greatest strength is...",
      "I'm passionate about...",
      "I would describe myself as...",
    ],
    tips: [
      "Speak clearly and confidently",
      "Use professional vocabulary",
      "Give specific examples",
      "Practice active listening",
    ],
  },
  hotel_booking: {
    id: "hotel_booking",
    title: "Hotel Booking",
    description: "Learn to make hotel reservations and handle check-in/check-out.",
    icon: "bed",
    level: "beginner",
    duration: "8 min",
    steps: 6,
    isPremium: false,
    objectives: [
      "Make a room reservation",
      "Specify room preferences",
      "Ask about amenities",
      "Handle check-in and check-out",
    ],
    keyPhrases: [
      "I'd like to make a reservation",
      "What's the check-in time?",
      "Is breakfast included?",
      "Could I have a late checkout?",
    ],
    tips: [
      "Know your travel dates",
      "Specify room type preferences",
      "Ask about additional charges",
      "Confirm cancellation policy",
    ],
  },
  restaurant: {
    id: "restaurant",
    title: "Restaurant Conversation",
    description: "Order food, ask about the menu, and interact with waitstaff.",
    icon: "restaurant",
    level: "beginner",
    duration: "8 min",
    steps: 6,
    isPremium: false,
    objectives: [
      "Order food and drinks",
      "Ask about menu items",
      "Make special requests",
      "Handle the bill",
    ],
    keyPhrases: [
      "I'd like to order...",
      "What do you recommend?",
      "Could I have the check?",
      "Can I make a reservation?",
    ],
    tips: [
      "Use polite expressions",
      "Specify dietary restrictions",
      "Ask about portion sizes",
      "Practice numbers for the bill",
    ],
  },
  travel: {
    id: "travel",
    title: "Travel English",
    description: "Navigate airports, hotels, and sightseeing with ease.",
    icon: "airplane",
    level: "beginner",
    duration: "10 min",
    steps: 7,
    isPremium: false,
    objectives: [
      "Ask for directions",
      "Use public transportation",
      "Buy tickets and souvenirs",
      "Handle travel emergencies",
    ],
    keyPhrases: [
      "How do I get to...?",
      "Where is the nearest...?",
      "How much does it cost?",
      "I need help with...",
    ],
    tips: [
      "Learn directional vocabulary",
      "Practice currency exchange",
      "Know emergency phrases",
      "Keep important documents handy",
    ],
  },
  business_meeting: {
    id: "business_meeting",
    title: "Business Meeting",
    description: "Participate in professional meetings and presentations.",
    icon: "briefcase",
    level: "advanced",
    duration: "12 min",
    steps: 8,
    isPremium: true,
    objectives: [
      "Lead a team meeting",
      "Present ideas clearly",
      "Handle Q&A sessions",
      "Negotiate effectively",
    ],
    keyPhrases: [
      "Let's move on to...",
      "I'd like to propose...",
      "Could you elaborate on...?",
      "Let's circle back to...",
    ],
    tips: [
      "Use formal business language",
      "Prepare talking points",
      "Practice active listening",
      "Take notes during meetings",
    ],
  },
  daily_life: {
    id: "daily_life",
    title: "Daily Life Situations",
    description: "Handle everyday conversations and social interactions.",
    icon: "chatbubbles",
    level: "beginner",
    duration: "6 min",
    steps: 5,
    isPremium: false,
    objectives: [
      "Introduce yourself",
      "Make small talk",
      "Ask for help",
      "Express opinions",
    ],
    keyPhrases: [
      "Nice to meet you",
      "How's it going?",
      "Could you help me?",
      "I think that...",
    ],
    tips: [
      "Use casual language",
      "Ask open-ended questions",
      "Show interest in others",
      "Practice common greetings",
    ],
  },
};

export const PRACTICE_LEVELS = [
  { id: "beginner", label: "Beginner", description: "Start with basic sentences and common phrases", color: "#22c55e" },
  { id: "intermediate", label: "Intermediate", description: "Practice more complex sentences and conversations", color: "#3b82f6" },
  { id: "advanced", label: "Advanced", description: "Master advanced vocabulary and natural speech patterns", color: "#d946ef" },
];

export const GRAMMAR_MISTAKE_TYPES = {
  tense: { label: "Tense", color: "#ef4444" },
  article: { label: "Article", color: "#f97316" },
  preposition: { label: "Preposition", color: "#eab308" },
  subject_verb_agreement: { label: "Subject-Verb Agreement", color: "#22c55e" },
  word_order: { label: "Word Order", color: "#06b6d4" },
  pluralization: { label: "Pluralization", color: "#3b82f6" },
  pronoun: { label: "Pronoun", color: "#8b5cf6" },
  conjunction: { label: "Conjunction", color: "#d946ef" },
  modifier: { label: "Modifier", color: "#ec4899" },
  punctuation: { label: "Punctuation", color: "#14b8a6" },
  spelling: { label: "Spelling", color: "#f43f5e" },
  other: { label: "Other", color: "#64748b" },
};
