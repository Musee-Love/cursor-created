import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Chat, Message } from '@/types';

interface ChatsState {
  chats: Chat[];
  activeChat: string | null;
  loading: boolean;
}

const initialState: ChatsState = {
  chats: [],
  activeChat: null,
  loading: false,
};

const chatsSlice = createSlice({
  name: 'chats',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setChats: (state, action: PayloadAction<Chat[]>) => {
      state.chats = action.payload;
    },
    addChat: (state, action: PayloadAction<Chat>) => {
      const existingChat = state.chats.find(c => c.id === action.payload.id);
      if (!existingChat) {
        state.chats.push(action.payload);
      }
    },
    removeChat: (state, action: PayloadAction<string>) => {
      state.chats = state.chats.filter(chat => chat.id !== action.payload);
      if (state.activeChat === action.payload) {
        state.activeChat = null;
      }
    },
    setActiveChat: (state, action: PayloadAction<string | null>) => {
      state.activeChat = action.payload;
    },
    addMessage: (state, action: PayloadAction<{ chatId: string; message: Message }>) => {
      const { chatId, message } = action.payload;
      const chat = state.chats.find(c => c.id === chatId);
      if (chat) {
        chat.messages.push(message);
        chat.lastMessage = message;
        chat.updatedAt = new Date();
      }
    },
    updateMessage: (state, action: PayloadAction<{ chatId: string; messageId: string; updates: Partial<Message> }>) => {
      const { chatId, messageId, updates } = action.payload;
      const chat = state.chats.find(c => c.id === chatId);
      if (chat) {
        const messageIndex = chat.messages.findIndex(m => m.id === messageId);
        if (messageIndex !== -1) {
          chat.messages[messageIndex] = { ...chat.messages[messageIndex], ...updates };
        }
      }
    },
    markMessagesAsRead: (state, action: PayloadAction<{ chatId: string; userId: string }>) => {
      const { chatId, userId } = action.payload;
      const chat = state.chats.find(c => c.id === chatId);
      if (chat) {
        chat.messages.forEach(message => {
          if (message.senderId !== userId && message.status !== 'read') {
            message.status = 'read';
          }
        });
      }
    },
    clearChats: (state) => {
      state.chats = [];
      state.activeChat = null;
    },
  },
});

export const {
  setLoading,
  setChats,
  addChat,
  removeChat,
  setActiveChat,
  addMessage,
  updateMessage,
  markMessagesAsRead,
  clearChats,
} = chatsSlice.actions;

export default chatsSlice.reducer;