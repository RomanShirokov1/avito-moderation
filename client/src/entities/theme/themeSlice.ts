import { createSlice } from '@reduxjs/toolkit';

export type ThemeMode = 'light' | 'dark';

const initialState: ThemeMode = (localStorage.getItem('theme') as ThemeMode) || 'light';

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      const next = state === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', next);
      return next;
    },
    setTheme: (_state, action: { payload: ThemeMode }) => {
      localStorage.setItem('theme', action.payload);
      return action.payload;
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export const themeReducer = themeSlice.reducer;
