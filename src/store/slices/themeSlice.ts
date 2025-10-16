import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeState } from '../../types';
import { STORAGE_KEYS } from '../../constants';

const initialState: ThemeState = {
  isDarkMode: false,
};

// Async thunk to initialize theme from storage
export const initializeTheme = createAsyncThunk(
  'theme/initialize',
  async (_, { rejectWithValue }) => {
    try {
      const savedTheme = await AsyncStorage.getItem(STORAGE_KEYS.THEME_MODE);
      return savedTheme === 'dark';
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to initialize theme');
    }
  }
);

// Async thunk to toggle theme
export const toggleTheme = createAsyncThunk(
  'theme/toggle',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { theme: ThemeState };
      const newTheme = !state.theme.isDarkMode;
      await AsyncStorage.setItem(STORAGE_KEYS.THEME_MODE, newTheme ? 'dark' : 'light');
      return newTheme;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to toggle theme');
    }
  }
);

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<boolean>) => {
      state.isDarkMode = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(initializeTheme.fulfilled, (state, action) => {
        state.isDarkMode = action.payload;
      })
      .addCase(toggleTheme.fulfilled, (state, action) => {
        state.isDarkMode = action.payload;
      });
  },
});

export const { setTheme } = themeSlice.actions;
export default themeSlice.reducer;
