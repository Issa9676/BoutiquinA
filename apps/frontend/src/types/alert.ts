export type AlertSeverity = 'critical' | 'warning' | 'info';

export interface AlertItem {
  id: string;
  title: string;
  description: string;
  severity: AlertSeverity;
  date: string;
  link?: string;
}
