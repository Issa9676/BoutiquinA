export type PaymentType = 'Reçu client' | 'Envoyé fournisseur';
export type PaymentMethod = 'Espèces' | 'Mobile Money' | 'Virement' | 'Chèque';

export interface Payment {
  id: string;
  reference: string;
  type: PaymentType;
  entityName: string;
  amount: number;
  method: PaymentMethod;
  date: string;
  notes?: string;
}
