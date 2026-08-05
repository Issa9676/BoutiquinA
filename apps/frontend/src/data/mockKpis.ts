import { KpiItem } from '../types/kpi';

export const mockKpis: KpiItem[] = [
  {
    id: '1',
    label: 'VENTES DU JOUR',
    value: 125000,
    isCurrency: true,
    iconName: 'ShoppingCart',
    color: 'blue',
    variation: {
      percentage: 12,
      isPositive: true,
      periodText: 'par rapport à hier',
    },
  },
  {
    id: '2',
    label: 'BÉNÉFICE DU JOUR',
    value: 45000,
    isCurrency: true,
    iconName: 'Briefcase',
    color: 'green',
    variation: {
      percentage: 8,
      isPositive: true,
      periodText: 'par rapport à hier',
    },
  },
  {
    id: '3',
    label: 'PRODUITS EN STOCK',
    value: 358,
    isCurrency: false,
    iconName: 'Box',
    color: 'orange',
    variation: undefined,
    link: {
      label: 'Total produits',
      url: '/produits',
    },
  },
  {
    id: '4',
    label: 'RUPTURES DE STOCK',
    value: 12,
    isCurrency: false,
    iconName: 'AlertTriangle',
    color: 'red',
    link: {
      label: 'Voir la liste',
      url: '/stock?filter=out_of_stock',
    },
  },
  {
    id: '5',
    label: 'CLIENTS',
    value: 245,
    isCurrency: false,
    iconName: 'Users',
    color: 'purple',
    link: {
      label: 'Voir tous les clients',
      url: '/clients',
    },
  },
  {
    id: '6',
    label: 'DETTES CLIENTS',
    value: 87500,
    isCurrency: true,
    iconName: 'Wallet',
    color: 'turquoise',
    link: {
      label: 'Voir les dettes',
      url: '/dettes-credits',
    },
  },
];
