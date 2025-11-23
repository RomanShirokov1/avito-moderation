export interface ModerationRecord {
  id: string;
  adId: string;
  moderator: string;
  createdAt: string;
  decision: 'approved' | 'rejected' | 'draft';
  comment?: string;
  reason?: string;
}
