import React, { useState } from 'react';
import { mockKpis } from '../data/mockKpis';
import { mockSalesEvolution } from '../data/mockSalesEvolution';
import { mockTopProducts } from '../data/mockTopProducts';
import { mockAlerts } from '../data/mockAlerts';
import { mockLowStock } from '../data/mockLowStock';
import { mockRecentSales } from '../data/mockRecentSales';
import { mockClientDebts } from '../data/mockClientDebts';
import { mockActivity } from '../data/mockActivity';

import { KpiCardsGrid } from '../components/dashboard/KpiCardsGrid';
import { SalesEvolutionChart } from '../components/dashboard/SalesEvolutionChart';
import { TopProductsList } from '../components/dashboard/TopProductsList';
import { AlertsPanel } from '../components/dashboard/AlertsPanel';
import { LowStockPanel } from '../components/dashboard/LowStockPanel';
import { RecentSalesTable } from '../components/dashboard/RecentSalesTable';
import { ClientDebtsTable } from '../components/dashboard/ClientDebtsTable';
import { RecentActivityFeed } from '../components/dashboard/RecentActivityFeed';
import { QuickActionsBar } from '../components/dashboard/QuickActionsBar';

import { Modal } from '../components/ui/Modal';
import { FormField } from '../components/ui/FormField';
import { useShop } from '../context/ShopContext';
import { Store, Sparkles, MapPin, Tag, ShieldCheck, Plus } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { currentShop, openOnboarding, formatPrice } = useShop();
  const [activeModal, setActiveModal] = useState<string | null>(null);

  // Form states for quick actions
  const [saleClient, setSaleClient] = useState('');
  const [saleProduct, setSaleProduct] = useState('');
  const [saleQty, setSaleQty] = useState('1');
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');

  const handleQuickAction = (key: string) => {
    setActiveModal(key);
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Action enregistrée avec succès !');
    setActiveModal(null);
  };

  return (
    <div className="space-y-6">
      {/* SaaS Shop Header Banner */}
      <div className="bg-gradient-to-r from-[#0F1B3D] via-slate-900 to-indigo-950 rounded-2xl p-5 text-white shadow-lg border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600/40 border border-indigo-400/30 flex items-center justify-center text-emerald-400 shadow-inner shrink-0">
            <Store className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl font-black text-white tracking-tight">{currentShop.name}</h1>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-bold uppercase">
                {currentShop.categoryLabel}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/20 text-[10px] font-mono font-bold">
                {currentShop.plan}
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1 flex items-center gap-2 font-medium">
              <span>{currentShop.slogan}</span>
              <span>•</span>
              <span className="flex items-center gap-1 text-slate-400">
                <MapPin className="w-3 h-3 text-indigo-400" />
                {currentShop.city}, {currentShop.country}
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="text-right hidden sm:block px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
            <p className="text-[10px] text-slate-400 font-medium">Monnaie de facturation</p>
            <p className="text-sm font-bold text-emerald-400 font-mono">{currentShop.currency}</p>
          </div>
          <button
            onClick={openOnboarding}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-md transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Générer un autre espace</span>
          </button>
        </div>
      </div>

      {/* 1. KPI Cards Grid (6 cards) */}
      <section>
        <KpiCardsGrid kpis={mockKpis} />
      </section>

      {/* 2. Middle Row: Sales Evolution Chart + Top Products */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SalesEvolutionChart data={mockSalesEvolution} />
        </div>
        <div className="lg:col-span-1">
          <TopProductsList products={mockTopProducts} />
        </div>
      </section>

      {/* 3. Third Row: Alerts + Low Stock */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AlertsPanel alerts={mockAlerts} />
        <LowStockPanel products={mockLowStock} />
      </section>

      {/* 4. Fourth Row: Recent Sales + Client Debts */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentSalesTable sales={mockRecentSales} />
        </div>
        <div className="lg:col-span-1">
          <ClientDebtsTable debts={mockClientDebts} />
        </div>
      </section>

      {/* 5. Fifth Row: Recent Activity Feed */}
      <section>
        <RecentActivityFeed activities={mockActivity} />
      </section>

      {/* 6. Bottom Bar: Quick Actions */}
      <section className="pt-2">
        <QuickActionsBar onAction={handleQuickAction} />
      </section>

      {/* Quick Action Modals */}
      <Modal
        isOpen={activeModal === 'new_sale'}
        onClose={() => setActiveModal(null)}
        title="Nouvelle Vente"
        subtitle="Enregistrer une nouvelle transaction en caisse"
      >
        <form onSubmit={handleModalSubmit} className="space-y-4">
          <FormField label="Client" required>
            <input
              type="text"
              value={saleClient}
              onChange={(e) => setSaleClient(e.target.value)}
              placeholder="Ex: Mamadou Diallo ou Client au comptoir"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
          </FormField>
          <FormField label="Produit" required>
            <select
              value={saleProduct}
              onChange={(e) => setSaleProduct(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              required
            >
              <option value="">Sélectionner un produit...</option>
              <option value="prod-1">Seau plastique 20L (3 500 FCFA)</option>
              <option value="prod-2">Couvercle 20L (1 200 FCFA)</option>
              <option value="prod-3">Pièce moteur P-40 (28 500 FCFA)</option>
            </select>
          </FormField>
          <FormField label="Quantité" required>
            <input
              type="number"
              min="1"
              value={saleQty}
              onChange={(e) => setSaleQty(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
          </FormField>
          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm"
            >
              Valider la vente
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={activeModal === 'add_product'}
        onClose={() => setActiveModal(null)}
        title="Ajouter un produit"
        subtitle="Créer un nouvel article dans le catalogue"
      >
        <form onSubmit={handleModalSubmit} className="space-y-4">
          <FormField label="Nom du produit" required>
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="Ex: Seau étanche 30L"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
          </FormField>
          <FormField label="Prix unitaire (FCFA)" required>
            <input
              type="number"
              value={productPrice}
              onChange={(e) => setProductPrice(e.target.value)}
              placeholder="Ex: 4500"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
          </FormField>
          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm"
            >
              Enregistrer
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={activeModal === 'add_client'}
        onClose={() => setActiveModal(null)}
        title="Ajouter un client"
        subtitle="Créer une nouvelle fiche client"
      >
        <form onSubmit={handleModalSubmit} className="space-y-4">
          <FormField label="Nom complet ou raison sociale" required>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="Ex: garage Moderne Thiès"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
          </FormField>
          <FormField label="Téléphone" required>
            <input
              type="text"
              value={clientPhone}
              onChange={(e) => setClientPhone(e.target.value)}
              placeholder="Ex: +221 77 000 00 00"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
          </FormField>
          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg shadow-sm"
            >
              Créer le client
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
