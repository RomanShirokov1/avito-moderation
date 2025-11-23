import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Ad } from './index';
import { adsApi } from '@/shared/api';

type AdDetailsState = {
  item: Ad | null;
  loading: boolean;
  error: string | null;
};

const initialState: AdDetailsState = {
  item: null,
  loading: false,
  error: null,
};

export const fetchAdById = createAsyncThunk<Ad, number | string>(
  'adDetails/fetchById',
  async (id) => {
    const data = await adsApi.getAdById(id);
    return data;
  },
);

export const approveCurrentAd = createAsyncThunk<Ad, number | string>(
  'adDetails/approve',
  async (id) => {
    const res = await adsApi.approveAd(id);
    return res.ad as Ad;
  },
);

export const rejectCurrentAd = createAsyncThunk<
  Ad,
  { id: number | string; reason: string; comment?: string }
>('adDetails/reject', async ({ id, reason, comment }) => {
  const res = await adsApi.rejectAd(id, { reason, comment });
  return res.ad as Ad;
});

export const requestChangesCurrentAd = createAsyncThunk<
  Ad,
  { id: number | string; reason: string; comment?: string }
>('adDetails/requestChanges', async ({ id, reason, comment }) => {
  const res = await adsApi.requestChanges(id, { reason, comment });
  return res.ad as Ad;
});

const adDetailsSlice = createSlice({
  name: 'adDetails',
  initialState,
  reducers: {
    clearAdDetails(state) {
      state.item = null;
      state.error = null;
      state.loading = false;
    },
    setAdDetails(state, action: PayloadAction<Ad | null>) {
      state.item = action.payload;
    },
  },
  extraReducers: (b) => {
    b.addCase(fetchAdById.pending, (s) => {
      s.loading = true;
      s.error = null;
    });
    b.addCase(fetchAdById.fulfilled, (s, a) => {
      s.loading = false;
      s.item = a.payload;
    });
    b.addCase(fetchAdById.rejected, (s, a) => {
      s.loading = false;
      s.error = a.error.message ?? 'Fetch failed';
    });

    b.addCase(approveCurrentAd.fulfilled, (s, a) => {
      s.item = a.payload;
    });
    b.addCase(rejectCurrentAd.fulfilled, (s, a) => {
      s.item = a.payload;
    });
    b.addCase(requestChangesCurrentAd.fulfilled, (s, a) => {
      s.item = a.payload;
    });
  },
});

export const { clearAdDetails, setAdDetails } = adDetailsSlice.actions;
export const adDetailsReducer = adDetailsSlice.reducer;
