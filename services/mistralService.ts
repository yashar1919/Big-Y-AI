/// <reference types="vite/client" />

import { logger } from "../utils/logger";
import { AIModel } from "../types";

const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY || "";
const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY || "";
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models";

class MistralService {
  private conversationHistory: Array<{ role: string; content: string }> = [];
  private currentModel: AIModel | null = null;

  startChat(model: AIModel) {
    this.currentModel = model;
    this.conversationHistory = [];
  }

  async *sendMessageStream(
    message: string,
    model: AIModel
  ): AsyncGenerator<string, void, unknown> {
    this.currentModel = model;

    let apiKey = "";
    let apiUrl = "";

    if (model.provider === "groq") {
      apiKey = GROQ_API_KEY;
      apiUrl = GROQ_URL;
    } else if (model.provider === "openrouter") {
      apiKey = OPENROUTER_API_KEY;
      apiUrl = OPENROUTER_URL;
    } else if (model.provider === "gemini") {
      apiKey = GEMINI_API_KEY;
      apiUrl = GEMINI_URL;
    }

    if (!apiKey) {
      throw new Error(
        `${model.provider.toUpperCase()}_API_KEY is not configured`
      );
    }

    logger.log(`Sending message to ${model.name}:`, message);
    logger.log("Provider:", model.provider);

    this.conversationHistory.push({
      role: "user",
      content: message,
    });

    try {
      logger.log(`Fetching from ${model.provider}...`);

      if (model.provider === "gemini") {
        yield* this.sendToGemini(model.model, apiKey);
      } else {
        const response = await fetch(apiUrl, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "HTTP-Referer": window.location.href,
            "X-Title": "Big Y Chat",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: model.model,
            messages: this.conversationHistory,
            stream: true,
            max_tokens: 2048,
          }),
        });

        logger.log("Response status:", response.status);

        if (!response.ok) {
          const error = await response.json();
          logger.error("API Error:", error);
          throw new Error(
            `${model.provider} Error: ${error.error?.message || response.statusText}`
          );
        }

        yield* this.processStream(response);
      }
    } catch (error) {
      logger.error("Error:", error);
      throw error;
    }
  }

  private async *sendToGemini(
    modelId: string,
    apiKey: string
  ): AsyncGenerator<string, void, unknown> {
    const url = `${GEMINI_URL}/${modelId}:generateContent?key=${apiKey}`;
    const lastMessage =
      this.conversationHistory[this.conversationHistory.length - 1]?.content ||
      "";

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: lastMessage,
              },
            ],
          },
        ],
        generationConfig: {
          maxOutputTokens: 2048,
        },
      }),
    });

    logger.log("Gemini Response status:", response.status);

    if (!response.ok) {
      const error = await response.json();
      logger.error("Gemini Error:", error);
      throw new Error(`Gemini Error: ${error.error?.message || response.statusText}`);
    }

    const data = await response.json();
    const fullResponse =
      data.candidates?.[0]?.content?.parts?.[0]?.text || "";

    if (fullResponse) {
      logger.log("Gemini response:", fullResponse.substring(0, 100));
      yield fullResponse;

      this.conversationHistory.push({
        role: "assistant",
        content: fullResponse,
      });
    }
  }

  private async *processStream(
    response: Response
  ): AsyncGenerator<string, void, unknown> {
    if (!response.body) {
      throw new Error("Response body is empty");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let fullResponse = "";
    let buffer = "";
    let chunkCount = 0;

    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        logger.log("Stream finished. Chunks:", chunkCount);
        break;
      }

      chunkCount++;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() || "";

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed === ":") continue;

        if (trimmed.startsWith("data: ")) {
          const data = trimmed.slice(6).trim();
          if (data === "[DONE]") continue;

          try {
            const parsed = JSON.parse(data);
            const text = parsed.choices?.[0]?.delta?.content;
            if (text) {
              fullResponse += text;
              yield text;
            }
          } catch (e) {
            logger.error("Parse error:", e);
          }
        }
      }
    }

    if (buffer.trim()) {
      const trimmed = buffer.trim();
      if (trimmed.startsWith("data: ")) {
        const data = trimmed.slice(6).trim();
        if (data !== "[DONE]") {
          try {
            const parsed = JSON.parse(data);
            const text = parsed.choices?.[0]?.delta?.content;
            if (text) {
              fullResponse += text;
              yield text;
            }
          } catch (e) {
            logger.error("Parse error:", e);
          }
        }
      }
    }

    if (fullResponse.trim()) {
      this.conversationHistory.push({
        role: "assistant",
        content: fullResponse,
      });
    }
  }
}

export const mistralService = new MistralService();
