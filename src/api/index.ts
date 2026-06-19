export { config, apiRequest, getActiveBackend, isUsingOpenAI, isUsingOllama } from "./client";
export { openai } from "./openai";
export { ollama } from "./ollama";
export { speechToText } from "./stt";
export { textToSpeech } from "./tts";

import { isUsingOpenAI, isUsingOllama } from "./client";
import { openai } from "./openai";
import { ollama } from "./ollama";
import { GrammarAnalysis } from "../types/grammar";
import { PronunciationFeedback } from "../types/chat";

function getAI() {
  if (isUsingOpenAI()) return openai;
  return ollama;
}

export const ai = {
  async chat(messages: { role: string; content: string }[]): Promise<string> {
    return getAI().chat(messages);
  },

  async correctGrammar(text: string): Promise<GrammarAnalysis> {
    return getAI().correctGrammar(text);
  },

  async analyzePronunciation(
    spokenText: string,
    targetText: string
  ): Promise<PronunciationFeedback> {
    return getAI().analyzePronunciation(spokenText, targetText);
  },

  async generateDailyChallenge(
    level: string
  ): Promise<{ sentences: string[]; topic: string }> {
    return getAI().generateDailyChallenge(level);
  },
};
