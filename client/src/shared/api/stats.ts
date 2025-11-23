import { http } from './http';

export type StatsPeriod = 'today' | 'week' | 'month';

export type SummaryStats = {
  totalReviewed: number;
  totalReviewedToday: number;
  totalReviewedThisWeek: number;
  totalReviewedThisMonth: number;
  approvedPercentage: number;
  rejectedPercentage: number;
  requestChangesPercentage: number;
  averageReviewTime: number;
};

export type ActivityPoint = {
  date: string;
  approved: number;
  rejected: number;
  requestChanges: number;
};

export type DecisionsChart = {
  approved: number;
  rejected: number;
  requestChanges: number;
};

export type CategoriesChart = Record<string, number>;

export const statsApi = {
  getSummary(period: StatsPeriod) {
    return http.get<SummaryStats>(`/stats/summary`, { params: { period } }).then((r) => r.data);
  },
  getActivity(period: StatsPeriod) {
    return http
      .get<ActivityPoint[]>(`/stats/chart/activity`, { params: { period } })
      .then((r) => r.data);
  },
  getDecisions(period: StatsPeriod) {
    return http
      .get<DecisionsChart>(`/stats/chart/decisions`, { params: { period } })
      .then((r) => r.data);
  },
  getCategories(period: StatsPeriod) {
    return http
      .get<CategoriesChart>(`/stats/chart/categories`, { params: { period } })
      .then((r) => r.data);
  },
};
