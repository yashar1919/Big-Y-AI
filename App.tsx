import React, { useState, useRef, useEffect, useCallback } from "react";
import Header from "./components/Header";
import ChatInput from "./components/ChatInput";
import MessageBubble from "./components/MessageBubble";
import ConfirmModal from "./components/ConfirmModal";
import ModelSelector from "./components/ModelSelector";
import { mistralService } from "./services/mistralService";
import { ChatMessage } from "./types";
import { Sparkles } from "lucide-react";
import { useTheme } from "./contexts/ThemeContext";
import { useModel } from "./contexts/ModelContext";
import { useColorScheme } from "./utils/colors";

const App: React.FC = () => {
  const { isDark } = useTheme();
  const { selectedModel } = useModel();
  const colors = useColorScheme();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showClearModal, setShowClearModal] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  // Initialize chat session on mount or when model changes
  useEffect(() => {
    try {
      mistralService.startChat(selectedModel);
      setMessages([]); // Clear messages when model changes
    } catch (e) {
      console.error("Failed to initialize chat service:", e);
    }
  }, [selectedModel]);

  const handleClear = useCallback(() => {
    setShowClearModal(true);
  }, []);

  const confirmClear = useCallback(() => {
    setShowClearModal(false);
    setMessages([]);
    mistralService.startChat(selectedModel);
  }, [selectedModel]);

  const cancelClear = useCallback(() => {
    setShowClearModal(false);
  }, []);

  const handleSend = useCallback(
    async (text: string) => {
      if (!text.trim() || isLoading) return;

      // 1. Add User Message
      const userMsgId = Date.now().toString();
      const userMsg: ChatMessage = {
        id: userMsgId,
        role: "user",
        text: text,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setIsLoading(true);

      // 2. Add Placeholder Model Message
      const modelMsgId = (Date.now() + 1).toString();
      const modelMsg: ChatMessage = {
        id: modelMsgId,
        role: "model",
        text: "", // Start empty
        isStreaming: true,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, modelMsg]);

      try {
        // 3. Stream Response
        let fullText = "";
        const stream = mistralService.sendMessageStream(text, selectedModel);

        for await (const chunk of stream) {
          fullText += chunk;
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === modelMsgId ? { ...msg, text: fullText } : msg,
            ),
          );
        }

        // 4. Finalize
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === modelMsgId ? { ...msg, isStreaming: false } : msg,
          ),
        );
      } catch (error) {
        console.error("Chat Error:", error);
        // Update the placeholder message to show error
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === modelMsgId
              ? {
                  ...msg,
                  text: "I'm sorry, I encountered an error connecting to the API. Please ensure your API key is configured correctly.",
                  isStreaming: false,
                  error: true,
                }
              : msg,
          ),
        );
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading],
  );

  const emptyBgColor = colors.bg.primary;
  const emptyIconBg = colors.bg.tertiary;
  const emptyIconColor = isDark ? "text-gray-600" : "text-gray-400";
  const emptyTitleColor = colors.text.secondary;
  const emptyTextColor = colors.text.tertiary;

  return (
    <div
      className={`flex flex-col h-screen ${colors.bg.primary} ${colors.text.primary} font-sans transition-colors`}
    >
      <Header onClear={handleClear} />

      <main className="flex-1 overflow-y-auto">
        <div
          className={`max-w-4xl mx-auto p-4 md:p-6 min-h-full flex flex-col ${colors.bg.primary}`}
        >
          {messages.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8 opacity-60">
              <div
                className={`w-16 h-16 ${emptyIconBg} rounded-2xl flex items-center justify-center mb-4 ${emptyIconColor}`}
              >
                <Sparkles size={32} />
              </div>
              <h2 className={`text-2xl font-semibold ${emptyTitleColor} mb-2`}>
                Welcome to Big"Y" Chat
              </h2>
              <p className={`${emptyTextColor} max-w-md`}>
                I can help you with writing, analysis, coding, and more. Type a
                message below to get started.
              </p>
            </div>
          ) : (
            <div className="space-y-2 pb-4">
              {messages.map((msg) => (
                <MessageBubble key={msg.id} message={msg} />
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </main>

      <ChatInput onSend={handleSend} isLoading={isLoading} />

      {/* Footer */}
      <footer
        className={`${colors.bg.secondary} ${colors.border} border-t py-2 px-4`}
      >
        <div className="max-w-4xl mx-auto text-center">
          <p className={`text-xs ${colors.text.tertiary}`}>
            Made with ❤️ by{" "}
            <span className={`font-semibold ${colors.text.secondary}`}>
              Univision Studio
            </span>
          </p>
        </div>
      </footer>
      <ConfirmModal
        isOpen={showClearModal}
        title="Clear Conversation"
        message="Are you sure you want to delete all messages? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirmClear}
        onCancel={cancelClear}
        isDangerous={true}
      />
    </div>
  );
};

export default App;
