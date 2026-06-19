import { config, apiRequest } from "./client";
import { GrammarAnalysis } from "../types/grammar";
import { PronunciationFeedback } from "../types/chat";

const BASE_URL = config.ollama.host;

export const ollama = {
  async chat(
    messages: { role: string; content: string }[]
  ): Promise<string> {
    const data = await apiRequest<{ message: { content: string } }>(
      BASE_URL,
      "/api/chat",
      {
        body: {
          model: config.ollama.model,
          messages: [
            {
              role: "system",
              content:
                "You are an expert English speaking coach. Help the user improve their English conversation skills. Provide natural responses, correct mistakes gently, and suggest improvements. Be encouraging and supportive. Keep responses concise (2-3 sentences).",
            },
            ...messages,
          ],
          stream: false,
          temperature: 0.7,
          max_tokens: 500,
        },
      }
    );
    return data.message?.content || "";
  },

  async generate(prompt: string): Promise<string> {
    const data = await apiRequest<{ response: string }>(
      BASE_URL,
      "/api/generate",
      {
        body: {
          model: config.ollama.model,
          prompt,
          stream: false,
          temperature: 0.3,
          max_tokens: 1000,
        },
      }
    );
    return data.response || "";
  },

  async correctGrammar(text: string): Promise<GrammarAnalysis> {
    const prompt = `Analyze the grammar of this English sentence and return a JSON object (no markdown, just raw JSON):
{
  "original": "${text}",
  "corrected": "corrected version",
  "mistakes": [
    {
      "word": "original word",
      "correction": "corrected word",
      "type": "tense|article|preposition|subject_verb_agreement|word_order|pluralization|pronoun|conjunction|modifier|punctuation|spelling|other",
      "explanation": "why this is wrong",
      "position": 0,
      "length": 5
    }
  ],
  "explanation": "overall grammar explanation",
  "suggestions": ["suggestion 1", "suggestion 2"],
  "score": 85
}

Text to analyze: "${text}"`;

    const response = await ollama.generate(prompt);
    try {
      return JSON.parse(response);
    } catch {
      return {
        original: text,
        corrected: text,
        mistakes: [],
        explanation: "Could not parse grammar analysis",
        suggestions: [],
        score: 100,
      };
    }
  },

  async analyzePronunciation(
    spokenText: string,
    targetText: string
  ): Promise<PronunciationFeedback> {
    const prompt = `Compare the spoken text with the target text and return a JSON object (no markdown, just raw JSON):
{
  "score": 0-100,
  "fluency": 0-100,
  "accuracy": 0-100,
  "completeness": 0-100,
  "mistakes": [
    {
      "word": "spoken word",
      "expected": "target word",
      "type": "mispronunciation|omission|addition|substitution",
      "position": 0
    }
  ],
  "suggestions": ["improvement suggestion 1", "suggestion 2"]
}

Target: "${targetText}"
Spoken: "${spokenText}"`;

    const response = await ollama.generate(prompt);
    try {
      return JSON.parse(response);
    } catch {
      return {
        score: 50,
        fluency: 50,
        accuracy: 50,
        completeness: 50,
        mistakes: [],
        suggestions: ["Try speaking more clearly", "Practice the sentence again"],
      };
    }
  },

  async generateDailyChallenge(
    level: string
  ): Promise<{ sentences: string[]; topic: string }> {
    const prompt = `Generate a daily English speaking challenge for ${level} level. Return a JSON object (no markdown, just raw JSON):
{
  "topic": "topic name",
  "sentences": ["sentence 1", "sentence 2", "sentence 3", "sentence 4", "sentence 5"]
}`;

    const response = await ollama.generate(prompt);
    try {
      return JSON.parse(response);
    } catch {
      return {
        topic: "Daily Conversation",
        sentences: [
          "Hello, how are you today?",
          "I would like to learn English.",
          "Can you help me practice?",
          "What is your name?",
          "Nice to meet you!",
        ],
      };
    }
  },

  async generateRolePlayResponse(
    scenario: string,
    step: number,
    userMessage: string,
    history: { role: string; content: string }[]
  ): Promise<{ response: string; feedback: string; score: number }> {
    const prompt = `You are running an English role-play scenario: "${scenario}".
Current step: ${step}
User message: "${userMessage}"

Generate a natural response from the role-play character and provide feedback on the user's English.
Return JSON (no markdown, just raw JSON):
{
  "response": "character's natural response",
  "feedback": "feedback on user's English",
  "score": 0-100
}`;

    const response = await ollama.generate(prompt);
    try {
      return JSON.parse(response);
    } catch {
      return {
        response: "Thank you. Please continue with the conversation.",
        feedback: "Good attempt! Try to use more complete sentences.",
        score: 70,
      };
    }
  },

  async generateVocabulary(
    level: string,
    topic: string
  ): Promise<{ word: string; definition: string; example: string }[]> {
    const prompt = `Generate 5 vocabulary words for ${level} level English learners on the topic of "${topic}".
Return JSON array (no markdown, just raw JSON):
[
  {
    "word": "word",
    "definition": "simple definition",
    "example": "example sentence using the word"
  }
]`;

    const response = await ollama.generate(prompt);
    try {
      return JSON.parse(response);
    } catch {
      return [];
    }
  },
};
