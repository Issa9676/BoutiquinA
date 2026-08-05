import { AlertItem } from '../types/alert';

export const mockAlerts: AlertItem[] = [
  {
    id: 'alt-1',
    title: 'Rupture de stock critique',
    description: '3 produits essentiels sont en rupture totale (Joints P-20, Bougies B4)',
    severity: 'critical',
    date: 'Aujourd\'hui 09:15',
    link: '/stock?filter=out_of_stock',
  },
  {
    id: 'alt-2',
    title: 'Créance client en retard',
    description: 'Client Mamadou Diallo - Échéance dépassée de 12 jours (35 000 FCFA)',
    severity: 'warning',
    date: 'Hier 16:40',
    link: '/dettes-credits',
  },
  {
    id: 'alt-3',
    title: 'Livraison fournisseur en attente',
    description: 'Commande #ACH-2025-04 chez SOTRA-Pièces prévue ce matin',
    severity: 'info',
    date: 'Aujourd\'hui 08:00',
    link: '/achats',
  },
  {
    id: 'alt-4',
    title: 'Seuil minimum atteint',
    description: 'Seau étanche 10L : stock restant (3 unités, seuil 5)',
    severity: 'warning',
    date: '17 Mai 14:20',
    link: '/stock',
  },
];
