export interface SalesDataPoint {
  date: string;
  sales: number; // en FCFA
  salesK: number; // en K FCFA
}

export const mockSalesEvolution: SalesDataPoint[] = [
  { date: '12 Mai', sales: 75000, salesK: 75 },
  { date: '13 Mai', sales: 110000, salesK: 110 },
  { date: '14 Mai', sales: 95000, salesK: 95 },
  { date: '15 Mai', sales: 140000, salesK: 140 },
  { date: '16 Mai', sales: 125000, salesK: 125 },
  { date: '17 Mai', sales: 185000, salesK: 185 },
  { date: '18 Mai', sales: 125000, salesK: 125 },
];
