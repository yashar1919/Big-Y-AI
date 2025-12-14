import React from "react";
import { useColorScheme } from "../utils/colors";

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  isDangerous?: boolean;
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  title,
  message,
  confirmText = "Delete",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  isDangerous = false,
}) => {
  const colors = useColorScheme();

  if (!isOpen) return null;

  const bgColor = colors.bg.primary === "bg-white" ? "bg-white" : "bg-gray-800";
  const textColor = colors.text.primary;
  const secondaryText = colors.text.secondary;
  const confirmBg = isDangerous
    ? "bg-red-500 hover:bg-red-600"
    : "bg-blue-500 hover:bg-blue-600";
  const cancelBg =
    colors.bg.primary === "bg-white"
      ? "bg-gray-100 hover:bg-gray-200 text-gray-900"
      : "bg-gray-700 hover:bg-gray-600 text-white";

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity"
        onClick={onCancel}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className={`${bgColor} rounded-2xl shadow-2xl max-w-sm w-full transform transition-all`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Body */}
          <div className="p-8">
            <h2 className={`text-xl font-semibold ${textColor} mb-3`}>
              {title}
            </h2>
            <p className={`${secondaryText} text-base leading-relaxed`}>
              {message}
            </p>
          </div>

          {/* Footer */}
          <div className="flex gap-3 px-8 pb-8 justify-end">
            <button
              onClick={onCancel}
              className={`px-6 py-2.5 rounded-lg font-medium transition-colors duration-200 ${cancelBg}`}
            >
              {cancelText}
            </button>
            <button
              onClick={onConfirm}
              className={`px-6 py-2.5 rounded-lg font-medium text-white transition-colors duration-200 ${confirmBg}`}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ConfirmModal;
