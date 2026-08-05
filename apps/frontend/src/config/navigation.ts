import {
  LayoutDashboard,
  Package,
  Layers,
  ShoppingCart,
  Users,
  Truck,
  ShoppingBag,
  CreditCard,
  Banknote,
  Receipt,
  FileText,
  BarChart3,
  UserCog,
  Settings,
  Briefcase,
  ShieldCheck,
  ClipboardList,
} from 'lucide-react';

export interface NavLinkItem {
  label: string;
  path: string;
  icon: any;
  badge?: number;
}

export interface NavSection {
  title: string;
  items: NavLinkItem[];
}

export const navigationConfig: NavSection[] = [
  {
    title: 'GESTION',
    items: [
      { label: 'Produits', path: '/produits', icon: Package },
      { label: 'Stock', path: '/stock', icon: Layers, badge: 12 },
      { label: 'Ventes', path: '/ventes', icon: ShoppingCart },
      { label: 'Clients', path: '/clients', icon: Users },
      { label: 'Fournisseurs', path: '/fournisseurs', icon: Truck },
      { label: 'Achats', path: '/achats', icon: ShoppingBag },
    ],
  },
  {
    title: 'RESSOURCES HUMAINES',
    items: [
      { label: 'Employés & RH', path: '/employes', icon: Briefcase },
    ],
  },
  {
    title: 'FINANCES',
    items: [
      { label: 'Dettes & Crédits', path: '/dettes-credits', icon: CreditCard, badge: 4 },
      { label: 'Paiements', path: '/paiements', icon: Banknote },
      { label: 'Dépenses', path: '/depenses', icon: Receipt },
    ],
  },
  {
    title: 'RAPPORTS & SÉCURITÉ',
    items: [
      { label: 'Rapports', path: '/rapports', icon: FileText },
      { label: 'Statistiques', path: '/statistiques', icon: BarChart3 },
      { label: 'Journal d\'Audit', path: '/audit', icon: ClipboardList },
    ],
  },
  {
    title: 'ADMINISTRATION',
    items: [
      { label: 'Utilisateurs', path: '/utilisateurs', icon: UserCog },
      { label: 'Rôles & Permissions', path: '/roles-permissions', icon: ShieldCheck },
      { label: 'Paramètres', path: '/parametres', icon: Settings },
    ],
  },
];

