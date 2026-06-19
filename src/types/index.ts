import { PracticeLevel } from "./speaking";
import { RolePlayScenario } from "./roleplay";

export type RootStackParamList = {
  Auth: undefined;
  MainTabs: undefined;
  Chat: { conversationId?: string };
  VoiceChat: undefined;
  PronunciationChecker: undefined;
  DailyPractice: { level?: PracticeLevel };
  GrammarCoach: undefined;
  RolePlayList: undefined;
  RolePlaySession: { scenario: RolePlayScenario };
  ProgressDashboard: undefined;
  Premium: undefined;
  Settings: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  Guest: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Practice: undefined;
  RolePlay: undefined;
  Progress: undefined;
  Settings: undefined;
};
