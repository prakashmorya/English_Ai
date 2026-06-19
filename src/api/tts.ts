import * as Speech from "expo-speech";
import { config } from "./client";

export const textToSpeech = {
  async speak(text: string, options?: {
    rate?: number;
    pitch?: number;
    volume?: number;
    onStart?: () => void;
    onDone?: () => void;
    onError?: (error: string) => void;
  }): Promise<void> {
    const isEnglish = /^[a-zA-Z0-9\s.,!?;:'"()-]+$/.test(text);

    if (config.tts.host && config.tts.host !== "http://localhost:5002") {
      try {
        const response = await fetch(`${config.tts.host}/api/tts`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text,
            voice: config.tts.voice,
          }),
        });

        if (response.ok) {
          const audioBlob = await response.blob();
          options?.onDone?.();
          return;
        }
      } catch {
        // Fallback to expo-speech
      }
    }

    Speech.speak(text, {
      language: isEnglish ? "en" : "en-US",
      rate: options?.rate ?? 0.8,
      pitch: options?.pitch ?? 1.0,
      volume: options?.volume ?? 1.0,
      onStart: options?.onStart,
      onDone: options?.onDone,
      onError: (error) => options?.onError?.(error.message),
    });
  },

  async stop(): Promise<void> {
    Speech.stop();
  },

  async pause(): Promise<void> {
    Speech.pause();
  },

  async resume(): Promise<void> {
    Speech.resume();
  },

  isSpeaking(): boolean {
    return Speech.isSpeakingAsync() as unknown as boolean;
  },

  getAvailableVoices(): string[] {
    return ["default"];
  },
};
