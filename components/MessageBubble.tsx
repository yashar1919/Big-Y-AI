import React from "react";
import ReactMarkdown from "react-markdown";
import { Bot, User, AlertCircle } from "lucide-react";
import { ChatMessage } from "../types";
import { useTheme } from "../contexts/ThemeContext";

interface MessageBubbleProps {
  message: ChatMessage;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const { isDark } = useTheme();
  const isUser = message.role === "user";
  const isError = message.error;

  // Conditional styling
  const avatarColor = isUser
    ? "bg-blue-600 text-white"
    : isError
    ? isDark
      ? "bg-red-900/40 text-red-400"
      : "bg-red-100 text-red-600"
    : "bg-emerald-600 text-white";

  const bubbleStyle = isUser
    ? "bg-blue-600 text-white border-blue-600 rounded-tr-sm"
    : isError
    ? isDark
      ? "bg-red-900/20 text-red-300 border-red-900/50 rounded-tl-sm"
      : "bg-red-50 text-red-800 border-red-100 rounded-tl-sm"
    : isDark
    ? "bg-gray-800 text-white border-gray-700 rounded-tl-sm"
    : "bg-gray-200 text-gray-800 border-gray-100 rounded-tl-sm";

  const proseClass = isUser
    ? "prose-invert"
    : isDark
    ? "dark:prose-invert"
    : "";

  return (
    <div
      className={`flex w-full mb-6 ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`flex max-w-[85%] md:max-w-[75%] ${
          isUser ? "flex-row-reverse" : "flex-row"
        } gap-3`}
      >
        {/* Avatar */}
        <div
          className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${avatarColor}`}
        >
          {isUser ? (
            <User size={16} />
          ) : isError ? (
            <AlertCircle size={16} />
          ) : (
            <Bot size={16} />
          )}
        </div>

        {/* Bubble */}
        <div
          className={`flex flex-col p-4 rounded-2xl shadow-sm border overflow-hidden ${bubbleStyle}`}
        >
          <div
            className={`prose prose-sm max-w-none wrap-break-words overflow-x-auto ${proseClass}`}
            style={{ wordBreak: "break-word", overflowWrap: "break-word" }}
          >
            {isError ? (
              <p className="m-0 font-medium">Error: {message.text}</p>
            ) : (
              <div className="whitespace-pre-wrap wrap-break-word">
                <ReactMarkdown
                  components={{
                    p: ({ children }) => (
                      <div className="mb-2 last:mb-0">{children}</div>
                    ),
                  }}
                  skipHtml={true}
                >
                  {message.text}
                </ReactMarkdown>
              </div>
            )}
          </div>

          {message.isStreaming && !isError && (
            <span className="inline-block w-2 h-2 mt-2 bg-emerald-400 rounded-full animate-pulse" />
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
