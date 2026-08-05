export type EmployeeStatus = 'actif' | 'inactif' | 'en_conge' | 'suspendu';
export type ContractType = 'CDI' | 'CDD' | 'Stage' | 'Prestation';

export interface Employee {
  id: string;
  code: string; // e.g. EMP-2024-001
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  hireDate: string;
  baseSalary: number; // In FCFA
  status: EmployeeStatus;
  contractType: ContractType;
  address?: string;
  emergencyContact?: string;
  nationalId?: string;
  cnssNumber?: string;
  avatarUrl?: string;
}

export interface SalaryPayment {
  id: string;
  employeeId: string;
  employeeName: string;
  monthYear: string; // e.g. "Août 2026"
  baseSalary: number;
  bonus: number;
  deductions: number;
  netPaid: number;
  paymentDate: string;
  paymentMethod: 'Virement' | 'Espèces' | 'Mobile Money';
  status: 'Payé' | 'En attente' | 'Annulé';
}
