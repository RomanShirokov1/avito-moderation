export type AdStatus = 'pending' | 'approved' | 'rejected' | 'draft';
export type AdPriority = 'normal' | 'urgent';

export type ModerationAction = 'approved' | 'rejected' | 'requestChanges';

export type ModerationHistoryEntry = {
  id: number;
  moderatorId: number;
  moderatorName: string;
  action: ModerationAction;
  reason: string | null;
  comment: string | null;
  timestamp: string;
};

export type Seller = {
  id: number;
  name: string;
  rating: string;
  totalAds: number;
  registeredAt: string;
};

export interface Ad {
  id: number;
  title: string;
  description: string;
  price: number;

  category: string;
  categoryId: number;

  status: AdStatus;
  priority: AdPriority;

  createdAt: string;
  updatedAt: string;

  images: string[];

  characteristics: Record<string, string>;
  moderationHistory: ModerationHistoryEntry[];

  seller: Seller;
}

export * from './adSlice';
export * from './adDetailsSlice';
