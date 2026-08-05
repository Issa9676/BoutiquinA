import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Building2,
  Users,
  DollarSign,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Play,
  Pause,
  Plus,
  Search,
  Filter,
  MoreVertical,
  Calendar,
  Sparkles,
  ArrowUpRight,
  TrendingUp,
  Settings,
  FileText,
  RefreshCw,
  Gift,
  ExternalLink,
  Sliders,
  Bell,
  Trash2,
  Check,
  Edit3,
  ArrowLeft,
  Store,
  Lock,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Shop } from '../types/shop';

export const SuperAdminPage: React.FC = () => {
  const {
    shops,
    currentShop,
    setCurrentShop,
    updateShopSubscription,
    extendTrial,
    toggleShopStatus,
    deleteShop,
    isSuperAdmin,
    loginAsSuperAdmin,
    user,
    openOnboarding,
  } = useShop();

  const [activeTab, setActiveTab] = useState<'tenants' | 'settings' | 'logs'>('tenants');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedShopForModal, setSelectedShopForModal] = useState<Shop | null>(null);
  const [trialExtensionDays, setTrialExtensionDays] = useState<number>(7);

  // Settings states
  const [defaultTrialDays, setDefaultTrialDays] = useState<number>(14);
  const [proPriceMonthly, setProPriceMonthly] = useState<number>(25000);
  const [enterprisePriceMonthly, setEnterprisePriceMonthly] = useState<number>(75000);
  const [announcementBanner, setAnnouncementBanner] = useState<string>(
    'Bienvenue sur BoutiquiNa SaaS V2.4! Nouvelle version du module Caisse POS disponible.'
  );
  const [maintenanceMode, setMaintenanceMode] = useState<boolean>(false);
  const [settingsSavedMessage, setSettingsSavedMessage] = useState<string | null>(null);

  // Filtered shops
  const filteredShops = shops.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.city.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || s.subscriptionStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Analytics Metrics
  const totalShopsCount = shops.length;
  const trialShopsCount = shops.filter((s) => s.subscriptionStatus === 'trial').length;
  const activeShopsCount = shops.filter((s) => s.subscriptionStatus === 'active').length;
  const suspendedShopsCount = shops.filter((s) => s.subscriptionStatus === 'suspended').length;
  const totalMrr = shops.reduce((acc, s) => acc + (s.mrr || (s.subscriptionStatus === 'active' ? s.monthlyFee || 25000 : 0)), 0);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsSavedMessage('Paramètres de la plateforme SaaS enregistrés avec succès !');
    setTimeout(() => setSettingsSavedMessage(null), 3500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 space-y-6 font-sans">
      {/* Isolated SuperAdmin Top Navigation Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-emerald-400 flex items-center justify-center text-white shadow-lg border border-white/20">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-black tracking-tight text-white">
                Console Créateur SuperAdmin SaaS
              </h1>
              <span className="text-[9px] font-mono font-black uppercase px-2 py-0.5 rounded-full bg-indigo-500/30 text-indigo-300 border border-indigo-400/30">
                Espace Sécurisé
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Interface d'administration isolée réservée au créateur de la plateforme
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-xs rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-400" />
            <span>Retour à l'Espace Commerce</span>
          </Link>
        </div>
      </div>

      {/* Top Banner / SuperAdmin Auth Banner */}
      {!isSuperAdmin && (
        <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-amber-500 shrink-0" />
            <div>
              <p className="text-sm font-bold text-amber-300">
                Mode Administrateur de Boutique Détecté
              </p>
              <p className="text-xs text-amber-200/80">
                Vous êtes actuellement connecté en tant que <strong>{user?.name}</strong>. Activez le privilège SuperAdmin SaaS pour gérer les abonnements et les boutiques.
              </p>
            </div>
          </div>
          <button
            onClick={loginAsSuperAdmin}
            className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-md transition-all shrink-0 cursor-pointer"
          >
            Activer Privilèges SuperAdmin
          </button>
        </div>
      )}

      {/* Main Page Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/90 text-white p-6 rounded-3xl shadow-xl border border-slate-800">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-emerald-400 flex items-center justify-center text-white shadow-lg border border-white/20">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black tracking-tight">SuperAdmin SaaS Multi-Tenant</h2>
              <span className="text-[10px] font-mono uppercase font-black px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Contrôle Central
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Gestion des boutiques, abonnements, essais gratuits de 14 jours & revenus récurrents (MRR).
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={openOnboarding}
            className="px-4 py-2.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 font-bold rounded-2xl text-xs flex items-center gap-2 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Nouvelle Boutique (Essai 14j)</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total MRR */}
        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-sm space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              MRR Global (Revenu Mensuel)
            </span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900">
            {totalMrr.toLocaleString('fr-FR')} FCFA
          </p>
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Facturation récurrente mensuelle active</span>
          </div>
        </div>

        {/* Total Tenants */}
        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Total Boutiques (Tenants)
            </span>
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
              <Building2 className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900">{totalShopsCount}</p>
          <p className="text-[11px] text-slate-500">Espaces isolés & configurés</p>
        </div>

        {/* In Trial */}
        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              En Période d'Essai (14 Jours)
            </span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
              <Gift className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-amber-600">{trialShopsCount}</p>
          <p className="text-[11px] text-amber-700 font-medium">Offre 14j sans engagement</p>
        </div>

        {/* Active Subscriptions */}
        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Abonnés Payants Pro/Enterprise
            </span>
            <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-blue-600">{activeShopsCount}</p>
          <p className="text-[11px] text-slate-500">Statut abonnement validé</p>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('tenants')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'tenants'
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Gestion des Boutiques ({totalShopsCount})</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'settings'
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>Configuration & Offre d'Essai</span>
        </button>

        <button
          onClick={() => setActiveTab('logs')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'logs'
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Journaux d'Audit SaaS</span>
        </button>
      </div>

      {/* TAB 1: TENANTS MANAGEMENT TABLE */}
      {activeTab === 'tenants' && (
        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden space-y-4 p-5">
          {/* Search & Filter Toolbar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Rechercher par nom, ville ou e-mail..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
              <span className="text-xs font-bold text-slate-500 flex items-center gap-1 shrink-0">
                <Filter className="w-3.5 h-3.5" /> Statut:
              </span>
              {[
                { id: 'all', label: 'Tous' },
                { id: 'trial', label: 'Essai (14j)' },
                { id: 'active', label: 'Actifs' },
                { id: 'suspended', label: 'Suspendus' },
              ].map((st) => (
                <button
                  key={st.id}
                  onClick={() => setStatusFilter(st.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    statusFilter === st.id
                      ? 'bg-indigo-600 text-white font-bold'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tenants Table */}
          <div className="overflow-x-auto border border-slate-100 rounded-2xl">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                  <th className="p-3.5">Boutique & Propriétaire</th>
                  <th className="p-3.5">Catégorie & Monnaie</th>
                  <th className="p-3.5">Formule Plan</th>
                  <th className="p-3.5">Statut Abonnement</th>
                  <th className="p-3.5">Durée d'Essai / Date</th>
                  <th className="p-3.5 text-right">Actions SuperAdmin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {filteredShops.map((s) => {
                  const isCurrent = s.id === currentShop.id;
                  return (
                    <tr key={s.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center shrink-0">
                            <Building2 className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 flex items-center gap-1.5">
                              {s.name}
                              {isCurrent && (
                                <span className="text-[9px] font-mono bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded font-bold">
                                  ACTIF
                                </span>
                              )}
                            </p>
                            <p className="text-[11px] text-slate-500">{s.email}</p>
                          </div>
                        </div>
                      </td>

                      <td className="p-3.5">
                        <p className="font-semibold text-slate-800">{s.categoryLabel}</p>
                        <p className="text-[11px] text-slate-500">
                          {s.city}, {s.country} ({s.currency})
                        </p>
                      </td>

                      <td className="p-3.5">
                        <span className="font-bold text-indigo-900 bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded-lg text-[11px]">
                          {s.plan} (25 000 FCFA/m)
                        </span>
                      </td>

                      <td className="p-3.5">
                        {s.subscriptionStatus === 'trial' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded-full font-bold text-[11px]">
                            <Clock className="w-3.5 h-3.5 text-amber-600" />
                            En Période d'Essai
                          </span>
                        )}
                        {s.subscriptionStatus === 'active' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-full font-bold text-[11px]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            Abonné Actif
                          </span>
                        )}
                        {s.subscriptionStatus === 'suspended' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-rose-50 text-rose-800 border border-rose-200 rounded-full font-bold text-[11px]">
                            <XCircle className="w-3.5 h-3.5 text-rose-600" />
                            Accès Suspendu
                          </span>
                        )}
                        {s.subscriptionStatus === 'expired' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 text-slate-700 border border-slate-300 rounded-full font-bold text-[11px]">
                            <AlertTriangle className="w-3.5 h-3.5 text-slate-500" />
                            Essai Expiré
                          </span>
                        )}
                      </td>

                      <td className="p-3.5">
                        <p className="font-bold text-slate-800">
                          {s.subscriptionStatus === 'trial'
                            ? `${s.trialDaysLeft} jours restants`
                            : `Créé le ${s.createdAt}`}
                        </p>
                        <p className="text-[10px] text-slate-500">
                          Fin essai: {s.trialEndDate || 'N/A'}
                        </p>
                      </td>

                      <td className="p-3.5 text-right space-x-1">
                        {/* Switch active shop */}
                        <button
                          onClick={() => setCurrentShop(s)}
                          title="Bascule vers cette boutique"
                          className="p-1.5 bg-slate-100 hover:bg-indigo-100 text-slate-700 hover:text-indigo-800 rounded-lg text-xs font-semibold cursor-pointer inline-flex items-center gap-1"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Ouvrir</span>
                        </button>

                        {/* Subscription Quick Actions */}
                        {s.subscriptionStatus === 'trial' && (
                          <button
                            onClick={() => updateShopSubscription(s.id, 'active')}
                            title="Valider l'abonnement payant Pro"
                            className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-lg font-bold cursor-pointer inline-flex items-center gap-1"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Activer</span>
                          </button>
                        )}

                        <button
                          onClick={() => setSelectedShopForModal(s)}
                          title="Modifier l'essai ou suspendre"
                          className="p-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg cursor-pointer"
                        >
                          <Sliders className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => {
                            if (confirm(`Voulez-vous vraiment supprimer le tenant "${s.name}" ?`)) {
                              deleteShop(s.id);
                            }
                          }}
                          title="Supprimer la boutique"
                          className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: PLATFORM CONFIGURATION & TRIAL SETTINGS */}
      {activeTab === 'settings' && (
        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-6 space-y-6 max-w-3xl">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Settings className="w-5 h-5 text-indigo-600" />
              Paramètres Global du SaaS & Offre d'Essai
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Configurez la durée de l'essai gratuit accordé lors de la création et les tarifs d'abonnement.
            </p>
          </div>

          {settingsSavedMessage && (
            <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-xs font-bold text-emerald-800 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{settingsSavedMessage}</span>
            </div>
          )}

          <form onSubmit={handleSaveSettings} className="space-y-5">
            {/* Trial Duration Setting */}
            <div className="p-4 bg-indigo-50/60 border border-indigo-100 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <label className="font-bold text-sm text-indigo-950 block">
                    Durée de la Période d'Essai Gratuit
                  </label>
                  <span className="text-xs text-indigo-700 block mt-0.5">
                    Accordé automatiquement à toute nouvelle boutique lors de l'onboarding.
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={1}
                    max={60}
                    value={defaultTrialDays}
                    onChange={(e) => setDefaultTrialDays(Number(e.target.value))}
                    className="w-20 px-3 py-2 bg-white border border-indigo-300 rounded-xl text-center font-black text-indigo-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  />
                  <span className="text-xs font-bold text-indigo-900">Jours</span>
                </div>
              </div>
            </div>

            {/* Pricing Config */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Prix Mensuel Plan Pro SaaS (FCFA)
                </label>
                <input
                  type="number"
                  value={proPriceMonthly}
                  onChange={(e) => setProPriceMonthly(Number(e.target.value))}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Prix Mensuel Plan Enterprise (FCFA)
                </label>
                <input
                  type="number"
                  value={enterprisePriceMonthly}
                  onChange={(e) => setEnterprisePriceMonthly(Number(e.target.value))}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>
            </div>

            {/* Global Announcement Message */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Bannière d'Annonce Globale (Affiché sur toutes les boutiques)
              </label>
              <textarea
                rows={2}
                value={announcementBanner}
                onChange={(e) => setAnnouncementBanner(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>

            {/* Maintenance Toggle */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-900">Mode Maintenance Global Platform</p>
                <p className="text-[11px] text-slate-500">
                  Affiche une page de maintenance temporaire à tous les gérants de boutiques.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMaintenanceMode(!maintenanceMode)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  maintenanceMode
                    ? 'bg-rose-600 text-white shadow-md'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                {maintenanceMode ? 'Maintenance Activée' : 'Inactif'}
              </button>
            </div>

            <button
              type="submit"
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-2xl shadow-lg cursor-pointer transition-all"
            >
              Enregistrer les Paramètres SaaS
            </button>
          </form>
        </div>
      )}

      {/* TAB 3: AUDIT LOGS */}
      {activeTab === 'logs' && (
        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-6 space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-600" />
            Journaux d'Audit & Événements Multi-Tenant
          </h3>

          <div className="space-y-3 text-xs">
            {[
              {
                time: 'Aujourd’hui 11:20',
                event: 'Création d’un nouvel espace tenant "Dakar Tech & Mobile"',
                details: 'Essai gratuit de 14 jours activé automatiquement. Date d’expiration: 15 Fév 2026.',
                type: 'creation',
              },
              {
                time: 'Hier 18:45',
                event: 'Conditions Générales d’Utilisation (CGU v2.4) acceptées',
                details: 'Compte gérant de "Maison de la Mode & Élégance" via admin@mode-elegance.sn.',
                type: 'cgu',
              },
              {
                time: '01 Fév 2026',
                event: 'Paiement d’abonnement mensuel validé',
                details: '25 000 FCFA reçus de "Maison de la Mode". Statut: Actif Pro.',
                type: 'payment',
              },
            ].map((log, idx) => (
              <div
                key={idx}
                className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl flex items-start gap-3"
              >
                <div className="p-2 rounded-xl bg-indigo-100 text-indigo-700 shrink-0 mt-0.5">
                  <Bell className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-slate-900">{log.event}</p>
                    <span className="text-[10px] text-slate-400 font-mono">{log.time}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-0.5">{log.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TENANT SUBSCRIPTION ACTION MODAL */}
      {selectedShopForModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl border border-slate-100 relative">
            <button
              onClick={() => setSelectedShopForModal(null)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-700 bg-slate-100 rounded-full cursor-pointer"
            >
              <XCircle className="w-5 h-5" />
            </button>

            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Sliders className="w-5 h-5 text-indigo-600" />
                Gestion de l'Abonnement Tenant
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Boutique: <strong>{selectedShopForModal.name}</strong>
              </p>
            </div>

            <div className="space-y-4 text-xs">
              {/* Prolong Trial */}
              <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl space-y-2">
                <p className="font-bold text-amber-900 flex items-center gap-1.5">
                  <Gift className="w-4 h-4 text-amber-600" />
                  Prolonger la période d'essai gratuit
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      extendTrial(selectedShopForModal.id, 7);
                      setSelectedShopForModal(null);
                    }}
                    className="flex-1 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-xs cursor-pointer"
                  >
                    + 7 Jours
                  </button>
                  <button
                    onClick={() => {
                      extendTrial(selectedShopForModal.id, 14);
                      setSelectedShopForModal(null);
                    }}
                    className="flex-1 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-xs cursor-pointer"
                  >
                    + 14 Jours
                  </button>
                </div>
              </div>

              {/* Activate Pro */}
              <button
                onClick={() => {
                  updateShopSubscription(selectedShopForModal.id, 'active', 'Pro SaaS');
                  setSelectedShopForModal(null);
                }}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <CheckCircle2 className="w-4 h-4" />
                Passer en Abonnement Actif Pro (25 000 FCFA/m)
              </button>

              {/* Suspend or Reactivate */}
              <button
                onClick={() => {
                  toggleShopStatus(selectedShopForModal.id);
                  setSelectedShopForModal(null);
                }}
                className={`w-full py-2.5 border font-bold rounded-2xl text-xs flex items-center justify-center gap-2 cursor-pointer ${
                  selectedShopForModal.subscriptionStatus === 'suspended'
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                    : 'bg-rose-50 text-rose-800 border-rose-300 hover:bg-rose-100'
                }`}
              >
                {selectedShopForModal.subscriptionStatus === 'suspended' ? (
                  <>
                    <Play className="w-4 h-4 text-emerald-600" />
                    Réactiver la Boutique Suspendue
                  </>
                ) : (
                  <>
                    <Pause className="w-4 h-4 text-rose-600" />
                    Suspendre temporairement l'accès
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
