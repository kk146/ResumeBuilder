import { configureStore } from '@reduxjs/toolkit';
import resumeReducer from './resumeSlice';

export const createAppStore = (preloadedState) =>
  configureStore({
    reducer: {
      resume: resumeReducer,
    },
    preloadedState,
  });

export const store = createAppStore();
