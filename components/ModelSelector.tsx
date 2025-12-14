import React, { useCallback } from "react";
import { useModel } from "../contexts/ModelContext";
import { useTheme } from "../contexts/ThemeContext";
import { ChevronDown } from "lucide-react";

const ModelSelector: React.FC = () => {
  const { selectedModel, setSelectedModel, availableModels } = useModel();
  const { isDark } = useTheme();

  const handleModelChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      const modelId = e.target.value;
      setSelectedModel(modelId);
    },
    [setSelectedModel]
  );

  const bgColor = isDark ? "bg-gray-800" : "bg-white";
  const borderColor = isDark ? "border-gray-700" : "border-gray-300";
  const textColor = isDark ? "text-white" : "text-gray-900";
  const hoverColor = isDark ? "hover:bg-gray-700" : "hover:bg-gray-50";

  return (
    <div className={`flex items-center gap-2 ${textColor}`}>
      <span className="text-xs font-medium">Model:</span>
      <div className="relative">
        <select
          value={selectedModel.id}
          onChange={handleModelChange}
          className={`appearance-none px-3 py-1 md:py-2 rounded-lg focus:ring-2 focus:outline-none focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent border ${bgColor} ${borderColor} ${textColor} cursor-pointer pr-8 text-xs font-medium transition-colors ${hoverColor}`}
        >
          {availableModels.map((model) => (
            <option key={model.id} value={model.id}>
              {model.icon} {model.name}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"
        />
      </div>
      <span className="text-xs text-gray-500">{selectedModel.description}</span>
    </div>
  );
};

export default ModelSelector;
