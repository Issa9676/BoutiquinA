export type AuditSeverity = 'info' | 'warning' | 'critical' | 'security';

export type AuditModule =
  | 'Produits'
  | 'Stock'
  | 'Ventes'
  | 'Employés'
  | 'Clients'
  | 'Fournisseurs'
  | 'Finances'
  | 'Permissions'
  | 'Authentification'
  | 'Système';

export interface AuditLog {
  id: string;
  timestamp: string; // ISO String or readable format
  userId: string;
  userName: string;
  userRole: string;
  action: string; // e.g. "Création de produit", "Ajustement de stock", "Modification de rôle"
  module: AuditModule;
  severity: AuditSeverity;
  targetEntity?: string; // e.g. "REF-892 (Filtre à huile Totale)"
  details: string;
  ipAddress: string;
  userAgent?: string;
  oldValues?: Record<string, any>;
  newValues?: Record<string, any>;
}
