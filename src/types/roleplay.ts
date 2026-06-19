import { PracticeLevel } from "./speaking";

export interface RolePlayScenarioDetail {
  id: RolePlayScenario;
  title: string;
  description: string;
  icon: string;
  level: PracticeLevel;
  duration: string;
  steps: number;
  isPremium: boolean;
  objectives: string[];
  keyPhrases: string[];
  tips: string[];
}

export type RolePlayScenario =
  | "job_interview"
  | "hotel_booking"
  | "restaurant"
  | "travel"
  | "business_meeting"
  | "daily_life";

export interface RolePlayMessage {
  id: string;
  role: "system" | "ai" | "user";
  content: string;
  expectedResponse?: string;
  hints?: string[];
  feedback?: string;
  score?: number;
}

export interface RolePlaySession {
  scenarioId: RolePlayScenario;
  currentStep: number;
  totalSteps: number;
  messages: RolePlayMessage[];
  score: number;
  completedSteps: number;
  isComplete: boolean;
  startedAt: string;
  completedAt?: string;
}
