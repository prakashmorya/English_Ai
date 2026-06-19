import { config, apiRequest } from "./client";
import { ChatMessage } from "../types/chat";
import { GrammarAnalysis, GrammarMistake } from "../types/grammar";
import { PronunciationFeedback, WordMistake } from "../types/chat";

const BASE_URL = "https://api.openai.com";
const headers = {
  Authorization: `Bearer ${config.openai.apiKey}`,
};

export const openai = {
  async chat(messages: { role: string; content: string }[]): Promise<string> {
    const data = await apiRequest<{
      choices: { message: { content: string } }[];
    }>(BASE_URL, "/v1/chat/completions", {
      headers,
      body: {
        model: config.openai.model,
        messages: [
          {
            role: "system",
            content:
              "You are an expert English speaking coach. Help the user improve their English conversation skills. Provide natural responses, correct mistakes gently, and suggest improvements. Be encouraging and supportive.",
          },
          ...messages,
        ],
        temperature: 0.7,
        max_tokens: 500,
      },
    });
    return data.choices[0]?.message?.content || "";
  },

  async transcribeAudio(audioBase64: string): Promise<string> {
    const data = await apiRequest<{ text: string }>(
      BASE_URL,
      "/v1/audio/transcriptions",
      {
        headers: {
          ...headers,
          "Content-Type": "multipart/form-data",
        },
        body: {
          file: audioBase64,
          model: "whisper-1",
          language: "en",
        },
      }
    );
    return data.text;
  },

  async correctGrammar(text: string): Promise<GrammarAnalysis> {
    const data = await apiRequest<{
      choices: { message: { content: string } }[];
    }>(BASE_URL, "/v1/chat/completions", {
      headers,
      body: {
        model: config.openai.model,
        messages: [
          {
            role: "system",
            content: `You are a grammar expert. Analyze the given text and return a JSON object with:
              - original: the original text
              - corrected: the corrected version
              - mistakes: array of { word, correction, type, explanation, position, length }
              - explanation: overall explanation
              - suggestions: array of improvement suggestions
              - score: number 0-100`,
          },
          { role: "user", content: text },
        ],
        temperature: 0.3,
        response_format: { type: "json_object" },
      },
    });
    return JSON.parse(data.choices[0]?.message?.content || "{}");
  },

  async analyzePronunciation(
    spokenText: string,
    targetText: string
  ): Promise<PronunciationFeedback> {
    const data = await apiRequest<{
      choices: { message: { content: string } }[];
    }>(BASE_URL, "/v1/chat/completions", {
      headers,
      body: {
        model: config.openai.model,
        messages: [
          {
            role: "system",
            content: `You are a pronunciation expert. Compare the spoken text with the target text and return JSON:
              - score: overall pronunciation score 0-100
              - fluency: fluency score 0-100
              - accuracy: accuracy score 0-100
              - completeness: completeness score 0-100
              - mistakes: array of { word, expected, type, position }
              - suggestions: array of improvement suggestions`,
          },
          {
            role: "user",
            content: `Target: "${targetText}"\nSpoken: "${spokenText}"`,
          },
        ],
        temperature: 0.3,
        response_format: { type: "json_object" },
      },
    });
    return JSON.parse(data.choices[0]?.message?.content || "{}");
  },

  async generateDailyChallenge(
    level: string
  ): Promise<{ sentences: string[]; topic: string }> {
    const data = await apiRequest<{
      choices: { message: { content: string } }[];
    }>(BASE_URL, "/v1/chat/completions", {
      headers,
      body: {
        model: config.openai.model,
        messages: [
          {
            role: "system",
            content: `Generate a daily English speaking challenge for ${level} level. Return JSON with:
              - topic: the topic
              - sentences: array of 5 practice sentences`,
          },
          { role: "user", content: "Generate a daily challenge" },
        ],
        temperature: 0.7,
        response_format: { type: "json_object" },
      },
    });
    return JSON.parse(data.choices[0]?.message?.content || "{}");
  },
};
