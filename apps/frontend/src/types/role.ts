export type ModuleKey =
  | 'tableau_de_bord'
  | 'produits'
  | 'stock'
  | 'ventes'
  | 'clients'
  | 'fournisseurs'
  | 'achats'
  | 'dettes_credits'
  | 'finances'
  | 'employes'
  | 'audit'
  | 'utilisateurs'
  | 'parametres';

export interface ModulePermission {
  view: boolean;
  create: boolean;
  edit: boolean;
  delete: boolean;
  export?: boolean;
}

export interface Role {
  id: string;
  code: string;
  name: string;
  description: string;
  badgeColor: string; // Tailwind color class e.g. "bg-purple-100 text-purple-800"
  userCount: number;
  isSystemRole: boolean;
  permissions: Record<ModuleKey, ModulePermission>;
}
