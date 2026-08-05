import { Client } from '../types/client';
import { Supplier } from '../types/supplier';
import { Purchase } from '../types/purchase';
import { Payment } from '../types/payment';
import { Expense } from '../types/expense';
import { User } from '../types/user';

export const mockClients: Client[] = [
  {
    id: 'cli-1',
    name: 'Mamadou Diallo',
    phone: '+221 77 123 45 67',
    address: 'Dakar, Medina Rue 22',
    email: 'mamadou.diallo@email.sn',
    totalPurchasesCount: 14,
    totalSpent: 345000,
    currentDebt: 0,
    lastPurchaseDate: '18 Mai 2025',
  },
  {
    id: 'cli-2',
    name: 'Entreprise BA & Frères',
    phone: '+221 78 456 78 90',
    address: 'Thiès, Quartier Mbour',
    email: 'contact@bafres.com',
    totalPurchasesCount: 8,
    totalSpent: 520000,
    currentDebt: 37000,
    lastPurchaseDate: '18 Mai 2025',
  },
  {
    id: 'cli-3',
    name: 'Ousmane Sow',
    phone: '+221 70 890 12 34',
    address: 'Rufisque, Nord',
    totalPurchasesCount: 5,
    totalSpent: 89000,
    currentDebt: 0,
    lastPurchaseDate: '18 Mai 2025',
  },
  {
    id: 'cli-4',
    name: 'Garage Moderne Mbour',
    phone: '+221 76 345 67 89',
    address: 'Mbour, Route Nationale',
    email: 'garagemoderne@gmail.com',
    totalPurchasesCount: 12,
    totalSpent: 680000,
    currentDebt: 58000,
    lastPurchaseDate: '17 Mai 2025',
  },
  {
    id: 'cli-5',
    name: 'Awa Ndiaye',
    phone: '+221 77 654 32 10',
    address: 'Dakar, Parcelles Assainies U15',
    totalPurchasesCount: 3,
    totalSpent: 21000,
    currentDebt: 0,
    lastPurchaseDate: '17 Mai 2025',
  },
  {
    id: 'cli-6',
    name: 'Samba Kane Transports',
    phone: '+221 77 888 99 00',
    address: 'Kaolack, Centre',
    totalPurchasesCount: 19,
    totalSpent: 1250000,
    currentDebt: 24500,
    lastPurchaseDate: '14 Mai 2025',
  },
];

export const mockSuppliers: Supplier[] = [
  {
    id: 'sup-1',
    name: 'SOTRA-Pièces SARL',
    contact: 'M. Cheikh Diop',
    phone: '+221 33 821 00 11',
    email: 'ventes@sotra-pieces.sn',
    suppliedProducts: ['Moteurs & Pièces', 'Filtres', 'Lubrifiants'],
    totalPurchasesAmount: 2450000,
    paymentStatus: 'À jour',
  },
  {
    id: 'sup-2',
    name: 'Plastiques du Sénégal',
    contact: 'Mme Fatou Binetou',
    phone: '+221 33 832 44 55',
    email: 'commercial@plastiques.sn',
    suppliedProducts: ['Seaux & Récipients'],
    totalPurchasesAmount: 1120000,
    paymentStatus: 'Crédit',
  },
  {
    id: 'sup-3',
    name: 'Afri-Joints & Accessoires',
    contact: 'M. Ibrahima Fall',
    phone: '+221 77 555 12 34',
    suppliedProducts: ['Accessoires & Joints'],
    totalPurchasesAmount: 480000,
    paymentStatus: 'À jour',
  },
];

export const mockPurchases: Purchase[] = [
  {
    id: 'ach-1',
    reference: 'ACH-2025-04',
    supplierId: 'sup-1',
    supplierName: 'SOTRA-Pièces SARL',
    items: [
      { productId: 'prod-3', productName: 'Pièce moteur P-40', quantity: 5, unitCost: 21000 },
      { productId: 'prod-5', productName: 'Filtre à huile HD 500', quantity: 10, unitCost: 4000 },
    ],
    itemsSummary: '5x Pièce moteur P-40, 10x Filtre à huile',
    totalAmount: 145000,
    status: 'Livré',
    date: '16 Mai 2025',
    expectedDeliveryDate: '16 Mai 2025',
  },
  {
    id: 'ach-2',
    reference: 'ACH-2025-05',
    supplierId: 'sup-2',
    supplierName: 'Plastiques du Sénégal',
    items: [
      { productId: 'prod-1', productName: 'Seau 20L', quantity: 50, unitCost: 2200 },
      { productId: 'prod-2', productName: 'Couvercle 20L', quantity: 50, unitCost: 700 },
    ],
    itemsSummary: '50x Seau 20L, 50x Couvercle 20L',
    totalAmount: 145000,
    status: 'En attente',
    date: '18 Mai 2025',
    expectedDeliveryDate: '20 Mai 2025',
  },
];

export const mockPayments: Payment[] = [
  {
    id: 'pay-1',
    reference: 'PAY-2025-042',
    type: 'Reçu client',
    entityName: 'Mamadou Diallo',
    amount: 23500,
    method: 'Espèces',
    date: '18 Mai 2025 14:32',
    notes: 'Règlement comptant facture VTE-089',
  },
  {
    id: 'pay-2',
    reference: 'PAY-2025-041',
    type: 'Reçu client',
    entityName: 'Entreprise BA & Frères',
    amount: 20000,
    method: 'Mobile Money',
    date: '18 Mai 2025 12:15',
    notes: 'Acompte facture VTE-088',
  },
  {
    id: 'pay-3',
    reference: 'PAY-2025-040',
    type: 'Envoyé fournisseur',
    entityName: 'SOTRA-Pièces SARL',
    amount: 100000,
    method: 'Virement',
    date: '15 Mai 2025 10:00',
    notes: 'Règlement partiel commande ACH-03',
  },
];

export const mockExpenses: Expense[] = [
  {
    id: 'exp-1',
    category: 'Loyer',
    description: 'Loyer du magasin principal - Mai 2025',
    amount: 150000,
    date: '02 Mai 2025',
    author: 'Admin',
  },
  {
    id: 'exp-2',
    category: 'Électricité & Eau',
    description: 'Facture Senelec trimestrielle',
    amount: 32500,
    date: '10 Mai 2025',
    author: 'Admin',
  },
  {
    id: 'exp-3',
    category: 'Transport',
    description: 'Frais de livraison pièces fournisseur Thiès',
    amount: 12000,
    date: '14 Mai 2025',
    author: 'Vendeur (VD)',
  },
];

export const mockUsers: User[] = [
  {
    id: 'usr-1',
    name: 'Vieux Diallo',
    email: 'vdiallo@boutiquina.sn',
    role: 'Vendeur',
    status: 'Actif',
    lastLogin: 'Aujourd\'hui 14:32',
    avatarInitials: 'VD',
  },
  {
    id: 'usr-2',
    name: 'Amadou Sow',
    email: 'asow@boutiquina.sn',
    role: 'Admin',
    status: 'Actif',
    lastLogin: 'Aujourd\'hui 11:15',
    avatarInitials: 'AS',
  },
  {
    id: 'usr-3',
    name: 'Modou Diop',
    email: 'mdiop@boutiquina.sn',
    role: 'Gestionnaire stock',
    status: 'Actif',
    lastLogin: 'Hier 18:00',
    avatarInitials: 'MD',
  },
];
