import React from "react";
import { Sparkles, Trash2, Moon, Sun } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { useColorScheme } from "../utils/colors";
import ModelSelector from "./ModelSelector";

interface HeaderProps {
  onClear: () => void;
}

const Header: React.FC<HeaderProps> = ({ onClear }) => {
  const { isDark, toggleTheme } = useTheme();
  const colors = useColorScheme();

  return (
    <header
      className={`${colors.bg.primary} ${colors.border} border-b sticky top-0 z-20 transition-colors`}
    >
      <div className="max-w-4xl mx-auto px-2 md:px-4 py-2 md:py-3">
        {/* Desktop Layout */}
        <div className="hidden md:flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-linear-to-br from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center text-white shadow-md">
              <Sparkles size={18} fill="currentColor" />
            </div>
            <h1
              className={`font-semibold text-lg ${colors.text.primary} tracking-tight`}
            >
              Big"Y" Chat
            </h1>
          </div>

          <div className="flex-1 flex justify-center">
            <ModelSelector />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className={`p-2 ${colors.text.tertiary} ${colors.hover.text} ${colors.hover.bg} rounded-lg transition-colors`}
              title={isDark ? "Light Mode" : "Dark Mode"}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button
              onClick={onClear}
              className={`p-2 ${colors.text.tertiary} ${colors.hover.red} rounded-lg transition-colors`}
              title="Clear Conversation"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 flex-1">
              <div className="w-8 h-8 bg-linear-to-br from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center text-white shadow-md">
                <Sparkles size={18} fill="currentColor" />
              </div>
              <h1
                className={`font-semibold text-base ${colors.text.primary} tracking-tight whitespace-nowrap`}
              >
                Big"Y" Chat
              </h1>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={toggleTheme}
                className={`p-2 ${colors.text.tertiary} ${colors.hover.text} ${colors.hover.bg} rounded-lg transition-colors`}
                title={isDark ? "Light Mode" : "Dark Mode"}
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              <button
                onClick={onClear}
                className={`p-2 ${colors.text.tertiary} ${colors.hover.red} rounded-lg transition-colors`}
                title="Clear Conversation"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>

          <div className="flex justify-center w-full">
            <ModelSelector />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
