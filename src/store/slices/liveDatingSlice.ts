import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User, LiveDatingPreferences } from '@/types';

interface LiveDatingState {
  isActive: boolean;
  onlineUsers: User[];
  currentMatch: User | null;
  preferences: LiveDatingPreferences | null;
  isSearching: boolean;
  onlineCount: number;
}

const initialState: LiveDatingState = {
  isActive: false,
  onlineUsers: [],
  currentMatch: null,
  preferences: null,
  isSearching: false,
  onlineCount: 0,
};

const liveDatingSlice = createSlice({
  name: 'liveDating',
  initialState,
  reducers: {
    setActive: (state, action: PayloadAction<boolean>) => {
      state.isActive = action.payload;
      if (!action.payload) {
        state.isSearching = false;
        state.currentMatch = null;
      }
    },
    setOnlineUsers: (state, action: PayloadAction<User[]>) => {
      state.onlineUsers = action.payload;
      state.onlineCount = action.payload.length;
    },
    addOnlineUser: (state, action: PayloadAction<User>) => {
      const exists = state.onlineUsers.find(u => u.id === action.payload.id);
      if (!exists) {
        state.onlineUsers.push(action.payload);
        state.onlineCount = state.onlineUsers.length;
      }
    },
    removeOnlineUser: (state, action: PayloadAction<string>) => {
      state.onlineUsers = state.onlineUsers.filter(u => u.id !== action.payload);
      state.onlineCount = state.onlineUsers.length;
    },
    setCurrentMatch: (state, action: PayloadAction<User | null>) => {
      state.currentMatch = action.payload;
      state.isSearching = false;
    },
    setPreferences: (state, action: PayloadAction<LiveDatingPreferences>) => {
      state.preferences = action.payload;
    },
    setSearching: (state, action: PayloadAction<boolean>) => {
      state.isSearching = action.payload;
      if (action.payload) {
        state.currentMatch = null;
      }
    },
    setOnlineCount: (state, action: PayloadAction<number>) => {
      state.onlineCount = action.payload;
    },
    clearLiveDating: (state) => {
      state.isActive = false;
      state.isSearching = false;
      state.currentMatch = null;
      state.onlineUsers = [];
      state.onlineCount = 0;
    },
  },
});

export const {
  setActive,
  setOnlineUsers,
  addOnlineUser,
  removeOnlineUser,
  setCurrentMatch,
  setPreferences,
  setSearching,
  setOnlineCount,
  clearLiveDating,
} = liveDatingSlice.actions;

export default liveDatingSlice.reducer;