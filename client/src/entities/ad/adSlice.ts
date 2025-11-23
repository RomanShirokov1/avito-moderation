import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import type { Ad } from './index';
import { adsApi } from '@/shared/api';
import type { GetAdsResponse } from '@/shared/api';

export type AdFilters = {
  status?: Ad['status'][];
  categoryId?: number;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  sortBy?: 'createdAt' | 'price' | 'priority';
  sortOrder?: 'asc' | 'desc';
};
type AdsState = {
  items: Ad[];
  loading: boolean;
  error: string | null;

  page: number;
  limit: number;
  totalItems: number;

  filters: {
    status?: Ad['status'][];
    categoryId?: number;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
    sortBy?: 'createdAt' | 'price' | 'priority';
    sortOrder?: 'asc' | 'desc';
  };
};

const initialState: AdsState = {
  items: [],
  loading: false,
  error: null,

  page: 1,
  limit: 10,
  totalItems: 0,

  filters: {
    status: undefined,
    categoryId: undefined,
    minPrice: undefined,
    maxPrice: undefined,
    search: undefined,
    sortBy: 'createdAt',
    sortOrder: 'desc',
  },
};

export const fetchAds = createAsyncThunk<GetAdsResponse, void, { state: { ads: AdsState } }>(
  'ads/fetchAds',
  async (_, thunkApi) => {
    const st = thunkApi.getState().ads;
    const data = await adsApi.getAds({
      page: st.page,
      limit: st.limit,
      ...st.filters,
    });
    return data;
  },
);

const adsSlice = createSlice({
  name: 'ads',
  initialState,
  reducers: {
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    setLimit(state, action: PayloadAction<number>) {
      state.limit = action.payload;
      state.page = 1;
    },
    setFilters(state, action: PayloadAction<Partial<AdsState['filters']>>) {
      state.filters = { ...state.filters, ...action.payload };
      state.page = 1;
    },
    resetFilters(state) {
      state.filters = initialState.filters;
      state.page = 1;
    },
  },
  extraReducers: (b) => {
    b.addCase(fetchAds.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    b.addCase(fetchAds.fulfilled, (state, action) => {
      state.loading = false;
      state.items = action.payload.ads;
      state.totalItems = action.payload.pagination.totalItems;
      state.page = action.payload.pagination.currentPage;
      state.limit = action.payload.pagination.itemsPerPage;
    });
    b.addCase(fetchAds.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message ?? 'Fetch failed';
    });
  },
});

export const { setPage, setLimit, setFilters, resetFilters } = adsSlice.actions;
export const adsReducer = adsSlice.reducer;
