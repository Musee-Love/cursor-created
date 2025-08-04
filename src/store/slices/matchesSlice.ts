import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Match } from '@/types';

interface MatchesState {
  matches: Match[];
  likes: string[]; // Array of user IDs who liked current user
  loading: boolean;
}

const initialState: MatchesState = {
  matches: [],
  likes: [],
  loading: false,
};

const matchesSlice = createSlice({
  name: 'matches',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    addMatch: (state, action: PayloadAction<Match>) => {
      const existingMatch = state.matches.find(m => m.id === action.payload.id);
      if (!existingMatch) {
        state.matches.push(action.payload);
      }
    },
    removeMatch: (state, action: PayloadAction<string>) => {
      state.matches = state.matches.filter(match => match.id !== action.payload);
    },
    setMatches: (state, action: PayloadAction<Match[]>) => {
      state.matches = action.payload;
    },
    addLike: (state, action: PayloadAction<string>) => {
      if (!state.likes.includes(action.payload)) {
        state.likes.push(action.payload);
      }
    },
    removeLike: (state, action: PayloadAction<string>) => {
      state.likes = state.likes.filter(userId => userId !== action.payload);
    },
    clearLikes: (state) => {
      state.likes = [];
    },
    clearMatches: (state) => {
      state.matches = [];
      state.likes = [];
    },
  },
});

export const {
  setLoading,
  addMatch,
  removeMatch,
  setMatches,
  addLike,
  removeLike,
  clearLikes,
  clearMatches,
} = matchesSlice.actions;

export default matchesSlice.reducer;