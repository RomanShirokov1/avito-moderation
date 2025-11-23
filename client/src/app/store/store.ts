import { configureStore } from '@reduxjs/toolkit';
import { adsReducer, adDetailsReducer } from '@/entities/ad';
import { statsReducer } from '@/entities/stats';
import { themeReducer } from '@/entities/theme';

export const store = configureStore({
  reducer: {
    ads: adsReducer,
    adDetails: adDetailsReducer,
    stats: statsReducer,
    theme: themeReducer,
  },
  middleware: (gdm) => gdm(),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
