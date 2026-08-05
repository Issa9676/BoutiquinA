export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

export interface Product {
  id: string;
  reference: string;
  name: string;
  category: string;
  unitPrice: number;
  stockQuantity: number;
  minStockThreshold: number;
  status: StockStatus;
  soldUnits?: number;
  description?: string;
  image?: string;
  color?: string;
}

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  date: string;
  type: 'entry' | 'exit';
  quantity: number;
  reason: 'Vente' | 'Achat' | 'Ajustement' | 'Perte' | 'Retour';
  author: string;
}
