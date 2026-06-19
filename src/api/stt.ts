import { config } from "./client";

let Voice: any = null;

function getVoice() {
  if (!Voice) {
    try {
      Voice = require("react-native-voice");
    } catch {
      Voice = {
        start: async () => {},
        stop: async () => ({}),
        destroy: async () => {},
        isAvailable: async () => false,
      };
    }
  }
  return Voice.default || Voice;
}

export const speechToText = {
  async startListening(
    onResult: (text: string) => void,
    onPartialResult?: (text: string) => void,
    onError?: (error: string) => void
  ): Promise<void> {
    const v = getVoice();
    v.onSpeechResults = (e: any) => {
      if (e.value && e.value.length > 0) {
        onResult(e.value[0]);
      }
    };

    v.onSpeechPartialResults = (e: any) => {
      if (e.value && e.value.length > 0 && onPartialResult) {
        onPartialResult(e.value[0]);
      }
    };

    v.onSpeechError = (e: any) => {
      if (onError) {
        onError(e.error?.message || "Speech recognition error");
      }
    };

    try {
      await v.start("en-US");
    } catch (err) {
      if (onError) {
        onError("Failed to start speech recognition");
      }
    }
  },

  async stopListening(): Promise<string> {
    try {
      const v = getVoice();
      const result = await v.stop();
      v.destroy();
      return result?.value?.[0] || "";
    } catch {
      return "";
    }
  },

  async checkPermission(): Promise<boolean> {
    try {
      const v = getVoice();
      const granted = await v.isAvailable();
      return !!granted;
    } catch {
      return false;
    }
  },

  async requestPermission(): Promise<boolean> {
    if (config.sttBackend === "ollama") {
      return true;
    }
    try {
      const v = getVoice();
      await v.requestPermission();
      return true;
    } catch {
      return false;
    }
  },
};
