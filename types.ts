export type Role = "user" | "model";

export interface ChatMessage {
  id: string;
  role: Role;
  text: string;
  isStreaming?: boolean;
  timestamp: number;
  error?: boolean;
}

export interface ChatState {
  messages: ChatMessage[];
  isLoading: boolean;
}

export interface AIModel {
  id: string;
  name: string;
  provider: "openrouter" | "groq" | "gemini";
  model: string;
  description: string;
  icon: string;
}

export interface ModelConfig {
  models: AIModel[];
  selectedModel: string;
}
