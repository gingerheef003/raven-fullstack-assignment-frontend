import { create } from 'zustand';
import type { ChatMessage } from '../services/aiService';
import type { EditProposal } from '../services/aiService';

interface ChatState {
  messages: ChatMessage[];
  currentProposal: EditProposal | null;
  isLoading: boolean;
  error: string | null;
}

interface ChatActions {
  addMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  updateMessageStatus: (messageId: string, status: ChatMessage['status']) => void;
  setCurrentProposal: (proposal: EditProposal | null) => void;
  setIsLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearChat: () => void;
  acceptProposal: (proposal: EditProposal) => void;
  rejectProposal: (proposal: EditProposal) => void;
}

const initialState: ChatState = {
  messages: [],
  currentProposal: null,
  isLoading: false,
  error: null,
};

export const useChatStore = create<ChatState & ChatActions>((set) => ({
  ...initialState,

  addMessage: (messageData) => {
    const message: ChatMessage = {
      ...messageData,
      id: Date.now().toString(),
      timestamp: new Date(),
    };

    set((state) => ({
      messages: [...state.messages, message],
    }));
  },

  updateMessageStatus: (messageId, status) => {
    set((state) => ({
      messages: state.messages.map((msg) =>
        msg.id === messageId ? { ...msg, status } : msg
      ),
    }));
  },

  setCurrentProposal: (proposal) => {
    set({ currentProposal: proposal });
  },

  setIsLoading: (loading) => {
    set({ isLoading: loading });
  },

  setError: (error) => {
    set({ error });
  },

  clearChat: () => {
    set(initialState);
  },

  acceptProposal: (_proposal) => {
    // This will be handled by the document store
    set({ currentProposal: null });
  },

  rejectProposal: (_proposal) => {
    set({ currentProposal: null });
  },
}));
