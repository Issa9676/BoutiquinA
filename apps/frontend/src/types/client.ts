export interface Client {
  id: string;
  name: string;
  phone: string;
  address?: string;
  email?: string;
  totalPurchasesCount: number;
  totalSpent: number;
  currentDebt: number;
  lastPurchaseDate: string;
}
