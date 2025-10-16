import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SplashState {
  isVisible: boolean;
  isInitialized: boolean;
}

const initialState: SplashState = {
  isVisible: true,
  isInitialized: false,
};

const splashSlice = createSlice({
  name: 'splash',
  initialState,
  reducers: {
    hideSplash: (state) => {
      state.isVisible = false;
    },
    setInitialized: (state, action: PayloadAction<boolean>) => {
      state.isInitialized = action.payload;
    },
    resetSplash: (state) => {
      state.isVisible = true;
      state.isInitialized = false;
    },
  },
});

export const { hideSplash, setInitialized, resetSplash } = splashSlice.actions;
export default splashSlice.reducer;
