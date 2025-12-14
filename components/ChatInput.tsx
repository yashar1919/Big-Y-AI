import React, { useState, useRef, useEffect } from "react";
import { SendHorizontal, Loader2 } from "lucide-react";
import { useColorScheme } from "../utils/colors";

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSend, isLoading }) => {
  const colors = useColorScheme();
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        150
      )}px`;
    }
  }, [input]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    // Trim only leading/trailing whitespace, preserve internal line breaks
    const trimmedInput = input.trim();
    if (trimmedInput && !isLoading) {
      onSend(trimmedInput);
      setInput("");
      // Reset height
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const inputBgColor =
    colors.bg.secondary === "bg-gray-50" ? "bg-gray-200" : "bg-gray-800";
  const inputTextColor =
    colors.text.primary === "text-gray-900" ? "text-gray-800" : "text-white";
  const placeholderColor =
    colors.text.tertiary === "text-gray-500"
      ? "placeholder-gray-500"
      : "placeholder-gray-400";
  const disabledBg =
    colors.bg.tertiary === "bg-gray-100" ? "bg-gray-200" : "bg-gray-700";
  const disabledText =
    colors.text.tertiary === "text-gray-500"
      ? "text-gray-400"
      : "text-gray-500";

  return (
    <div
      className={`${colors.border} border-t ${colors.bg.primary} p-4 sticky bottom-0 z-10 w-full transition-colors`}
    >
      <div
        className={`max-w-4xl mx-auto relative flex items-end ${inputBgColor} ${colors.border} rounded-2xl shadow-sm focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-all`}
      >
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder='Message Big"Y"...'
          disabled={isLoading}
          rows={1}
          className={`w-full bg-transparent border-none ${inputTextColor} ${placeholderColor} px-4 py-3 focus:ring-0 focus:outline-none resize-none max-h-37.5 overflow-y-auto rounded-2xl`}
          style={{ minHeight: "48px" }}
        />
        <button
          onClick={() => handleSubmit()}
          disabled={!input.trim() || isLoading}
          className={`mb-1.5 mr-2 p-2 rounded-xl shrink-0 transition-colors ${
            input.trim() && !isLoading
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : `${disabledBg} ${disabledText} cursor-not-allowed`
          }`}
          aria-label="Send message"
        >
          {isLoading ? (
            <Loader2 className="animate-spin" size={20} />
          ) : (
            <SendHorizontal size={20} />
          )}
        </button>
      </div>
      <div className="text-center mt-2">
        <p className={`text-xs ${colors.text.tertiary}`}>
          Big"Y" may display inaccurate info, including about people, so
          double-check its responses.
        </p>
      </div>
    </div>
  );
};

export default ChatInput;
