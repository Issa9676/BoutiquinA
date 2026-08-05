export type ActivityType = 'sale' | 'stock' | 'payment' | 'debt' | 'client' | 'supplier';

export interface ActivityItem {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  time: string;
  amount?: number;
  badgeColor?: 'blue' | 'green' | 'orange' | 'red' | 'purple';
}
