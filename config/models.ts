import { AIModel } from "../types";

export const availableModels: AIModel[] = [
  {
    id: "groq-llama-3.3-70b",
    name: "Groq Llama 3.3 70B",
    provider: "groq",
    model: "llama-3.3-70b-versatile",
    description: "Latest model",
    icon: "L",
  },
  {
    id: "groq-llama-3.1-8b",
    name: "Groq Llama 3.1 8B",
    provider: "groq",
    model: "llama-3.1-8b-instant",
    description: "Fast and lightweight",
    icon: "F",
  },
  {
    id: "groq-qwen-72b",
    name: "Groq Qwen 72B",
    provider: "groq",
    model: "qwen2-72b",
    description: "Multilingual support",
    icon: "Q",
  },
  {
    id: "gemini-2.0-flash",
    name: "Google Gemini 2.0 Flash",
    provider: "gemini",
    model: "gemini-2.0-flash",
    description: "Latest Gemini",
    icon: "G",
  },
  {
    id: "mistral-openrouter",
    name: "Mistral 7B (OpenRouter)",
    provider: "openrouter",
    model: "mistralai/mistral-7b-instruct:free",
    description: "Fast inference",
    icon: "M",
  },
];

export const getModelConfig = (modelId: string) => {
  return availableModels.find((m) => m.id === modelId) || availableModels[0];
};

export const DEFAULT_MODEL = "groq-llama-3.3-70b";
