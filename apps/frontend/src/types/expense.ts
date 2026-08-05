export interface Expense {
  id: string;
  category: 'Loyer' | 'Transport' | 'Salaires' | 'Électricité & Eau' | 'Entretien' | 'Divers';
  description: string;
  amount: number;
  date: string;
  author: string;
}
