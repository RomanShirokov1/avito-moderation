import { http } from './http';

export type Moderator = {
  id: number;
  name: string;
  email: string;
  role: string;
  statistics: {
    totalReviewed: number;
    todayReviewed: number;
    thisWeekReviewed: number;
    thisMonthReviewed: number;
    averageReviewTime: number;
    approvalRate: number;
  };
  permissions: string[];
};

export const moderatorApi = {
  async getMe() {
    const { data } = await http.get<Moderator>('/moderators/me');
    return data;
  },
};
