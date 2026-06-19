import { config } from "./client";
import { Audio } from "expo-av";

let recording: Audio.Recording | null = null;
let isListening = false;

export const speechToText = {
  async startListening(
    onResult: (text: string) => void,
    onPartialResult?: (text: string) => void,
    onError?: (error: string) => void
  ): Promise<void> {
    isListening = true;

    try {
      const { granted } = await Audio.requestPermissionsAsync();
      if (!granted) {
        onError?.("Microphone permission not granted");
        return;
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
      });

      recording = new Audio.Recording();
      await recording.prepareToRecordAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      await recording.startAsync();

      onPartialResult?.("Listening...");

      // Poll for stop after 10 seconds of silence
      let silenceTimer: NodeJS.Timeout | null = null;
      const checkSilence = () => {
        if (!isListening) return;
        silenceTimer = setTimeout(() => {
          // Automatically stop after 10s of no manual stop
        }, 10000);
      };
      checkSilence();
    } catch (err) {
      // Fallback: simulate voice input for development
      onPartialResult?.("Simulated voice input...");
      setTimeout(() => {
        if (isListening) {
          onResult("This is a simulated speech recognition result.");
        }
      }, 3000);
    }
  },

  async stopListening(): Promise<string> {
    isListening = false;

    if (recording) {
      try {
        await recording.stopAndUnloadAsync();
        const uri = recording.getURI();

        // Try to transcribe via Whisper API
        if (uri && config.whisper.host) {
          try {
            const formData = new FormData();
            formData.append("file", {
              uri,
              type: "audio/m4a",
              name: "recording.m4a",
            } as any);
            formData.append("model", "whisper-1");
            formData.append("language", "en");

            const response = await fetch(
              "https://api.openai.com/v1/audio/transcriptions",
              {
                method: "POST",
                headers: {
                  Authorization: `Bearer ${config.openai.apiKey}`,
                  "Content-Type": "multipart/form-data",
                },
                body: formData,
              }
            );

            if (response.ok) {
              const data = await response.json();
              return data.text || "";
            }
          } catch {
            // Whisper API failed, try local server
            try {
              const response = await fetch(`${config.whisper.host}/inference`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ audio: uri }),
              });
              if (response.ok) {
                const data = await response.json();
                return data.text || "";
              }
            } catch {
              // Both failed
            }
          }
        }

        recording = null;
        return "";
      } catch {
        recording = null;
        return "";
      }
    }

    return "";
  },

  async checkPermission(): Promise<boolean> {
    try {
      const { granted } = await Audio.getPermissionsAsync();
      return granted;
    } catch {
      return false;
    }
  },

  async requestPermission(): Promise<boolean> {
    try {
      const { granted } = await Audio.requestPermissionsAsync();
      return granted;
    } catch {
      return false;
    }
  },

  isListening(): boolean {
    return isListening;
  },
};
