export type PaymentMode = 'Espèces' | 'Crédit' | 'Mobile Money' | 'Virement';
export type SaleStatus = 'Payé' | 'Partiel' | 'En attente' | 'Annulé';

export interface SaleItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Sale {
  id: string;
  reference: string;
  clientId: string;
  clientName: string;
  clientPhone?: string;
  items: SaleItem[];
  itemsSummary: string;
  totalAmount: number;
  paidAmount: number;
  paymentMode: PaymentMode;
  status: SaleStatus;
  date: string;
  time: string;
}
