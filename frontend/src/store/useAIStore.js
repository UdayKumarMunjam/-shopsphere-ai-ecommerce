import { create } from "zustand";

import toast from "react-hot-toast";

import api from "../services/axios";

const useAIStore = create(
  (set, get) => ({
    messages: [],

    loading: false,

    error: null,

    sendMessage: async (
      prompt
    ) => {
      try {
        if (!prompt.trim()) {
          return;
        }

        const userMessage = {
          role: "user",
          text: prompt,
        };

        set((state) => ({
          messages: [
            ...state.messages,
            userMessage,
          ],
          loading: true,
          error: null,
        }));

        const res =
          await api.post(
            "/ai/chat",
            {
              prompt,
            }
          );

        const aiMessage = {
          role: "assistant",
          text:
            res.data.answer ||
            "No response generated",
        };

        set((state) => ({
          messages: [
            ...state.messages,
            aiMessage,
          ],
          loading: false,
        }));

        return {
          success: true,
        };
      } catch (error) {
        const message =
          error.response?.data
            ?.message ||
          "AI service unavailable";

        set({
          loading: false,
          error: message,
        });

        toast.error(message);

        return {
          success: false,
          message,
        };
      }
    },

    clearChat: () => {
      set({
        messages: [],
      });

      toast.success(
        "Chat cleared"
      );
    },

    clearError: () => {
      set({
        error: null,
      });
    },

    getLastMessage: () => {
      const messages =
        get().messages;

      if (
        messages.length === 0
      ) {
        return null;
      }

      return messages[
        messages.length - 1
      ];
    },
  })
);

export default useAIStore;