import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { statsApi } from '@/shared/api/stats';
import type {
  StatsPeriod,
  SummaryStats,
  ActivityPoint,
  DecisionsChart,
  CategoriesChart,
} from '@/shared/api/stats';

type StatsState = {
  period: StatsPeriod;

  summary: SummaryStats | null;
  activity: ActivityPoint[];
  decisions: DecisionsChart | null;
  categories: CategoriesChart | null;

  loading: boolean;
  error: string | null;
};

const initialState: StatsState = {
  period: 'week',

  summary: null,
  activity: [],
  decisions: null,
  categories: null,

  loading: false,
  error: null,
};

export const fetchStatsAll = createAsyncThunk<
  {
    summary: SummaryStats;
    activity: ActivityPoint[];
    decisions: DecisionsChart;
    categories: CategoriesChart;
  },
  StatsPeriod
>('stats/fetchAll', async (period) => {
  const [summary, activity, decisions, categories] = await Promise.all([
    statsApi.getSummary(period),
    statsApi.getActivity(period),
    statsApi.getDecisions(period),
    statsApi.getCategories(period),
  ]);

  return { summary, activity, decisions, categories };
});

const statsSlice = createSlice({
  name: 'stats',
  initialState,
  reducers: {
    setPeriod(state, action: PayloadAction<StatsPeriod>) {
      state.period = action.payload;
    },
  },
  extraReducers: (b) => {
    b.addCase(fetchStatsAll.pending, (s) => {
      s.loading = true;
      s.error = null;
    });
    b.addCase(fetchStatsAll.fulfilled, (s, a) => {
      s.loading = false;
      s.summary = a.payload.summary;
      s.activity = a.payload.activity;
      s.decisions = a.payload.decisions;
      s.categories = a.payload.categories;
    });
    b.addCase(fetchStatsAll.rejected, (s, a) => {
      s.loading = false;
      s.error = a.error.message ?? 'Stats fetch failed';
    });
  },
});

export const { setPeriod } = statsSlice.actions;
export const statsReducer = statsSlice.reducer;
