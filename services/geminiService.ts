import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

// Ensure the API key is available
const API_KEY = process.env.API_KEY || '';

class GeminiService {
  private ai: GoogleGenAI;
  private chatSession: Chat | null = null;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: API_KEY });
  }

  /**
   * Initializes a new chat session.
   * We use gemini-2.5-flash for a balance of speed and quality.
   */
  startChat() {
    this.chatSession = this.ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: 'You are a helpful, concise, and friendly AI assistant. You answer questions clearly and accurately using Markdown formatting where appropriate.',
      },
    });
  }

  /**
   * Sends a message to the model and yields chunks of the response as they stream in.
   */
  async *sendMessageStream(message: string): AsyncGenerator<string, void, unknown> {
    if (!this.chatSession) {
      this.startChat();
    }

    if (!this.chatSession) {
      throw new Error("Failed to initialize chat session.");
    }

    try {
      const result = await this.chatSession.sendMessageStream({ message });

      for await (const chunk of result) {
        const responseChunk = chunk as GenerateContentResponse;
        if (responseChunk.text) {
          yield responseChunk.text;
        }
      }
    } catch (error) {
      console.error("Error generating content:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();