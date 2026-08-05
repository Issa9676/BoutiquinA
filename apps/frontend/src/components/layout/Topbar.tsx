import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { SearchBar } from './SearchBar';
import { IconButton } from '../ui/IconButton';
import { Avatar } from '../ui/Avatar';
import { Menu, Bell, Printer, ChevronDown, CheckCircle, AlertTriangle, ShieldCheck, Plus } from 'lucide-react';
import { ShopSelector } from './ShopSelector';
import { useShop } from '../../context/ShopContext';

interface TopbarProps {
  onToggleSidebar: () => void;
}

const getPageTitle = (pathname: string): string => {
  switch (pathname) {
    case '/':
      return 'Tableau de bord';
    case '/produits':
      return 'Gestion des Produits';
    case '/stock':
      return 'Gestion des Stocks';
    case '/ventes':
      return 'Gestion des Ventes';
    case '/clients':
      return 'Gestion des Clients';
    case '/fournisseurs':
      return 'Gestion des Fournisseurs';
    case '/achats':
      return 'Achats & Approvisionnements';
    case '/dettes-credits':
      return 'Dettes & Crédits';
    case '/paiements':
      return 'Gestion des Paiements';
    case '/depenses':
      return 'Gestion des Dépenses';
    case '/rapports':
      return 'Rapports d\'Activité';
    case '/statistiques':
      return 'Statistiques & Analyses';
    case '/utilisateurs':
      return 'Gestion des Utilisateurs';
    case '/employes':
      return 'Gestion du Personnel (RH)';
    case '/roles-permissions':
      return 'Rôles & Permissions';
    case '/audit':
      return 'Journal d\'Audit & Sécurité';
    case '/parametres':
      return 'Paramètres du Système';
    default:
      return 'Tableau de bord';
  }
};

export const Topbar: React.FC<TopbarProps> = ({ onToggleSidebar }) => {
  const location = useLocation();
  const title = getPageTitle(location.pathname);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const { openOnboarding } = useShop();

  const handlePrint = () => {
    window.print();
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200/80 px-4 lg:px-6 flex items-center justify-between gap-4 shadow-2xs">
      {/* Left section: Hamburger + Title */}
      <div className="flex items-center gap-3">
        <IconButton
          icon={<Menu className="w-5 h-5" />}
          onClick={onToggleSidebar}
          variant="ghost"
          label="Menu"
          className="lg:hidden text-slate-600"
        />
        <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight whitespace-nowrap">
          {title}
        </h2>
      </div>

      {/* Center: SearchBar */}
      <div className="hidden md:flex flex-1 justify-center max-w-lg mx-4">
        <SearchBar />
      </div>

      {/* Right section: Shop Selector + Actions + User Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Active Shop Selector */}
        <ShopSelector isSidebarVariant={false} />

        {/* Quick New Shop Button */}
        <button
          onClick={openOnboarding}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 rounded-2xl text-xs font-bold transition-all cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Générer Shop</span>
        </button>

        {/* Printer button */}
        <IconButton
          icon={<Printer className="w-4 h-4 text-slate-600" />}
          onClick={handlePrint}
          variant="ghost"
          label="Imprimer la page"
          title="Imprimer"
        />

        {/* Notification Bell with Badge */}
        <div className="relative">
          <IconButton
            icon={<Bell className="w-4 h-4 text-slate-600" />}
            badgeCount={5}
            onClick={() => setShowNotifications(!showNotifications)}
            variant="ghost"
            label="Notifications"
            title="Notifications"
          />

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-100 p-4 z-50 animate-fadeIn">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                <h4 className="text-xs font-bold text-slate-800">Notifications (5)</h4>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-[11px] text-blue-600 font-medium hover:underline"
                >
                  Tout marquer lu
                </button>
              </div>
              <div className="space-y-2 text-xs max-h-64 overflow-y-auto">
                <div className="p-2 rounded-lg bg-rose-50 border border-rose-100 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-rose-900">Rupture de stock critique</p>
                    <p className="text-[11px] text-rose-700">Joints P-20 et Bougies B4 épuisés</p>
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-amber-50 border border-amber-100 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-amber-900">Créance en retard</p>
                    <p className="text-[11px] text-amber-700">Client Mamadou Diallo (35 000 FCFA)</p>
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-blue-50 border border-blue-100 flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-blue-900">Acompte reçu</p>
                    <p className="text-[11px] text-blue-700">Entreprise BA & Frères : 20 000 FCFA</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="h-6 w-px bg-slate-200 mx-1 hidden sm:block" />

        {/* User Profile dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2.5 p-1 rounded-xl hover:bg-slate-100/80 transition-colors focus:outline-none"
          >
            <Avatar initials="VD" size="sm" />
            <div className="hidden sm:block text-left">
              <p className="text-xs font-bold text-slate-800 leading-tight">Vieux Diallo</p>
              <p className="text-[10px] text-slate-500 font-medium">Vendeur</p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 text-xs text-slate-700 animate-fadeIn">
              <div className="px-3 py-2 border-b border-slate-100">
                <p className="font-bold text-slate-900">Vieux Diallo</p>
                <p className="text-slate-400 text-[10px]">vdiallo@boutiquina.sn</p>
                <span className="inline-flex items-center gap-1 mt-1 px-1.5 py-0.5 bg-blue-50 text-blue-700 rounded text-[10px] font-semibold">
                  <ShieldCheck className="w-3 h-3" /> Vendeur principal
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowProfileMenu(false);
                  alert('Mon profil utilisateur');
                }}
                className="w-full text-left px-3 py-2 hover:bg-slate-50 transition-colors"
              >
                Mon profil
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowProfileMenu(false);
                  alert('Paramètres du compte');
                }}
                className="w-full text-left px-3 py-2 hover:bg-slate-50 transition-colors"
              >
                Paramètres
              </button>
              <div className="border-t border-slate-100 my-1" />
              <button
                type="button"
                onClick={() => {
                  setShowProfileMenu(false);
                  alert('Déconnexion');
                }}
                className="w-full text-left px-3 py-2 text-rose-600 hover:bg-rose-50 transition-colors font-medium"
              >
                Déconnexion
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
