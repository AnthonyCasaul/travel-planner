// ============================================================
// Chat Store - AI conversation state
// ============================================================

import { create } from "zustand";
import { ChatMessage } from "../types";
import { generateId } from "../utils/helpers";

export interface ChatState {
  messages: ChatMessage[];
  isTyping: boolean;
  error: string | null;

  addMessage: (
    role: "user" | "assistant",
    content: string,
    suggestions?: string[],
  ) => void;
  setTyping: (typing: boolean) => void;
  setError: (error: string | null) => void;
  clearMessages: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hi! I'm your AI Travel Assistant. ✈️ Tell me where you'd like to go, and I'll help you plan the perfect trip with personalized recommendations, outfit suggestions, and budget breakdowns!",
      timestamp: new Date().toISOString(),
      suggestions: [
        "Plan a trip to Tokyo",
        "Best beaches in Bali",
        "European city break ideas",
      ],
    },
  ],
  isTyping: false,
  error: null,

  addMessage: (role, content, suggestions) => {
    const msg: ChatMessage = {
      id: generateId(),
      role,
      content,
      timestamp: new Date().toISOString(),
      suggestions,
    };
    set((state) => ({ messages: [...state.messages, msg] }));
  },

  setTyping: (typing) => set({ isTyping: typing }),
  setError: (error) => set({ error }),

  clearMessages: () =>
    set({
      messages: [
        {
          id: "welcome",
          role: "assistant",
          content:
            "Hi! I'm your AI Travel Assistant. ✈️ Tell me where you'd like to go!",
          timestamp: new Date().toISOString(),
          suggestions: [
            "Plan a trip to Tokyo",
            "Best beaches in Bali",
            "European city break ideas",
          ],
        },
      ],
    }),
}));
