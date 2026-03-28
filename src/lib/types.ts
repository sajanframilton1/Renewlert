export type RenewalType = 'domain' | 'ssl' | 'payment';

export interface RenewalItem {
  id: string;
  name: string;
  type: RenewalType;
  renewalDate: string;
  provider: string;
  notes?: string;
  status: 'active' | 'expiring' | 'overdue';
}

export interface RenewalStats {
  total: number;
  expiringSoon: number;
  overdue: number;
  byType: Record<RenewalType, number>;
}