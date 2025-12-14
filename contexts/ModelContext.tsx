import React, { createContext, useContext, useState, useEffect } from "react";
import { DEFAULT_MODEL, availableModels } from "../config/models";
import { AIModel } from "../types";
import { logger } from "../utils/logger";

interface ModelContextType {
  selectedModel: AIModel;
  setSelectedModel: (modelId: string) => void;
  availableModels: AIModel[];
}

const ModelContext = createContext<ModelContextType | undefined>(undefined);

export const ModelProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [selectedModelId, setSelectedModelId] = useState<string>(() => {
    // Load from localStorage or use default
    if (typeof window !== "undefined") {
      return localStorage.getItem("selectedModel") || DEFAULT_MODEL;
    }
    return DEFAULT_MODEL;
  });

  const selectedModel =
    availableModels.find((m) => m.id === selectedModelId) || availableModels[0];

  // Sync to localStorage whenever selectedModelId changes
  useEffect(() => {
    localStorage.setItem("selectedModel", selectedModelId);
  }, [selectedModelId]);

  // Clear conversation when model changes
  useEffect(() => {
    logger.log("Model changed to:", selectedModel.name);
  }, [selectedModel.id]);

  const setSelectedModel = (modelId: string) => {
    logger.log("Attempting to switch model to:", modelId);
    const model = availableModels.find((m) => m.id === modelId);
    if (model) {
      logger.log("Successfully switching to:", model.name);
      setSelectedModelId(modelId);
    } else {
      logger.warn("Model not found:", modelId);
    }
  };

  return (
    <ModelContext.Provider
      value={{
        selectedModel,
        setSelectedModel,
        availableModels,
      }}
    >
      {children}
    </ModelContext.Provider>
  );
};

export const useModel = () => {
  const context = useContext(ModelContext);
  if (!context) {
    throw new Error("useModel must be used within ModelProvider");
  }
  return context;
};
