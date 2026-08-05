export interface Supplier {
  id: string;
  name: string;
  contact: string;
  phone: string;
  email?: string;
  suppliedProducts: string[];
  totalPurchasesAmount: number;
  paymentStatus: 'À jour' | 'En attente' | 'Crédit';
}
