import { useTheme } from "../contexts/ThemeContext";

// Light mode colors
export const lightColors = {
  bg: {
    primary: "bg-white",
    secondary: "bg-gray-50",
    tertiary: "bg-gray-100",
  },
  text: {
    primary: "text-gray-900",
    secondary: "text-gray-700",
    tertiary: "text-gray-500",
  },
  border: "border-gray-200",
  hover: {
    bg: "hover:bg-gray-100",
    text: "hover:text-gray-700",
    red: "hover:text-red-600 hover:bg-red-50",
  },
};

// Dark mode colors - all use gray-900 for consistency
export const darkColors = {
  bg: {
    primary: "bg-gray-900",
    secondary: "bg-gray-800",
    tertiary: "bg-gray-700",
  },
  text: {
    primary: "text-white",
    secondary: "text-gray-300",
    tertiary: "text-gray-400",
  },
  border: "border-gray-800",
  hover: {
    bg: "hover:bg-gray-800",
    text: "hover:text-gray-200",
    red: "hover:text-red-400 hover:bg-red-900/30",
  },
};

// Hook to get conditional colors
export const useColorScheme = () => {
  const { isDark } = useTheme();
  return isDark ? darkColors : lightColors;
};
