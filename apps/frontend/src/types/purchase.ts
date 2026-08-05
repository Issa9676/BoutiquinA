export type PurchaseStatus = 'Livré' | 'En attente' | 'Annulé';

export interface PurchaseItem {
  productId: string;
  productName: string;
  quantity: number;
  unitCost: number;
}

export interface Purchase {
  id: string;
  reference: string;
  supplierId: string;
  supplierName: string;
  items: PurchaseItem[];
  itemsSummary: string;
  totalAmount: number;
  status: PurchaseStatus;
  date: string;
  expectedDeliveryDate?: string;
}
