import Constants from "expo-constants";

const ENV = Constants.expoConfig?.extra || {};

function getEnv(key: string, defaultValue = ""): string {
  return (process.env as Record<string, string>)[key] || defaultValue;
}

export const config = {
  aiBackend: getEnv("EXPO_PUBLIC_AI_BACKEND", "ollama"),
  ollama: {
    host: getEnv("EXPO_PUBLIC_OLLAMA_HOST", "http://localhost:11434"),
    model: getEnv("EXPO_PUBLIC_OLLAMA_MODEL", "mistral"),
  },
  openai: {
    apiKey: getEnv("EXPO_PUBLIC_OPENAI_API_KEY", ""),
    model: getEnv("EXPO_PUBLIC_OPENAI_MODEL", "gpt-4"),
  },
  sttBackend: getEnv("EXPO_PUBLIC_STT_BACKEND", "ollama"),
  whisper: {
    host: getEnv("EXPO_PUBLIC_WHISPER_HOST", "http://localhost:8080"),
  },
  tts: {
    host: getEnv("EXPO_PUBLIC_TTS_HOST", "http://localhost:5002"),
    voice: getEnv("EXPO_PUBLIC_TTS_VOICE", "default"),
  },
  maxFreeConversations: parseInt(getEnv("EXPO_PUBLIC_MAX_FREE_CONVERSATIONS", "5"), 10),
};

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

interface RequestOptions {
  method?: HttpMethod;
  headers?: Record<string, string>;
  body?: unknown;
  timeout?: number;
}

export async function apiRequest<T>(
  baseUrl: string,
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { method = "POST", headers = {}, body, timeout = 30000 } = options;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(`${baseUrl}${endpoint}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return (await response.json()) as T;
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
}

export function getActiveBackend() {
  return config.aiBackend;
}

export function isUsingOpenAI(): boolean {
  return config.aiBackend === "openai" && !!config.openai.apiKey;
}

export function isUsingOllama(): boolean {
  return config.aiBackend === "ollama";
}
