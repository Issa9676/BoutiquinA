export type DebtType = 'client' | 'supplier';
export type DebtStatus = 'En retard' | 'À jour' | 'Partiel';

export interface Debt {
  id: string;
  type: DebtType;
  entityId: string;
  entityName: string;
  amountDue: number;
  status: DebtStatus;
  dueDate: string;
  lastMovementDate: string;
  notes?: string;
}
