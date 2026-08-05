export type KpiColor = 'blue' | 'green' | 'orange' | 'red' | 'purple' | 'turquoise';

export interface KpiItem {
  id: string;
  label: string;
  value: string | number;
  iconName: string;
  color: KpiColor;
  variation?: {
    percentage: number;
    isPositive: boolean;
    periodText: string;
  };
  link?: {
    label: string;
    url: string;
  };
  isCurrency?: boolean;
}
