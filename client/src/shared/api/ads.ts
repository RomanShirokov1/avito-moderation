import { http } from './http';
import type { Ad } from '@/entities/ad';

export type GetAdsParams = {
  page?: number;
  limit?: number;
  status?: Ad['status'][];
  categoryId?: number;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  sortBy?: 'createdAt' | 'price' | 'priority';
  sortOrder?: 'asc' | 'desc';
};

export type GetAdsResponse = {
  ads: Ad[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
  };
};

export const adsApi = {
  async getAds(params: GetAdsParams) {
    const { data } = await http.get<GetAdsResponse>('/ads', { params });
    return data;
  },

  async getAdById(id: number | string) {
    const { data } = await http.get<Ad>(`/ads/${id}`);
    return data;
  },

  async approveAd(id: number | string) {
    const { data } = await http.post(`/ads/${id}/approve`);
    return data;
  },

  async rejectAd(id: number | string, payload: { reason: string; comment?: string }) {
    const { data } = await http.post(`/ads/${id}/reject`, payload);
    return data;
  },

  async requestChanges(id: number | string, payload: { reason: string; comment?: string }) {
    const { data } = await http.post(`/ads/${id}/request-changes`, payload);
    return data;
  },
};
