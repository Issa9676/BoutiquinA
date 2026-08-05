import { ActivityItem } from '../types/activity';

export const mockActivity: ActivityItem[] = [
  {
    id: 'act-1',
    type: 'sale',
    title: 'Nouvelle vente effectuée',
    description: 'Vente VTE-2025-089 à Mamadou Diallo (5x Seau 20L)',
    time: 'Il y a 15 min',
    amount: 23500,
    badgeColor: 'blue',
  },
  {
    id: 'act-2',
    type: 'payment',
    title: 'Paiement partiel reçu',
    description: 'Acompte reçu de Entreprise BA & Frères (Espèces)',
    time: 'Il y a 2 heures',
    amount: 20000,
    badgeColor: 'green',
  },
  {
    id: 'act-3',
    type: 'stock',
    title: 'Alerte stock critique',
    description: "Le produit Joint d'étanchéité XL est passé à 2 unités en stock",
    time: 'Il y a 3 heures',
    badgeColor: 'red',
  },
  {
    id: 'act-4',
    type: 'client',
    title: 'Nouveau client enregistré',
    description: 'Création de la fiche client pour Garage Moderne Mbour',
    time: 'Hier 17:05',
    badgeColor: 'purple',
  },
  {
    id: 'act-5',
    type: 'supplier',
    title: 'Réception d\'approvisionnement',
    description: 'Commande ACH-04 livrée par SOTRA-Pièces (30 articles)',
    time: '16 Mai 11:30',
    amount: 145000,
    badgeColor: 'orange',
  },
];
