import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { navigationConfig } from '../../config/navigation';
import { SidebarSection } from './SidebarSection';
import { SidebarLink } from './SidebarLink';
import {
  LayoutDashboard,
  LogOut,
  Store,
  X,
  Plus,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { ShopSelector } from './ShopSelector';
import { useShop } from '../../context/ShopContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const currentPath = location.pathname;
  const { openOnboarding, logout, isSidebarCollapsed, toggleSidebarCollapsed } = useShop();

  return (
    <>
      {/* Backdrop for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs lg:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 bg-[#0F1B3D] text-white flex flex-col justify-between transition-all duration-300 ease-in-out lg:translate-x-0 ${
          isSidebarCollapsed ? 'w-20' : 'w-64'
        } ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        {/* Header SaaS Logo + Collapse Toggle Button */}
        <div className="p-3.5 border-b border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              onClick={onClose}
              className={`flex items-center gap-2.5 group ${
                isSidebarCollapsed ? 'justify-center w-full' : ''
              }`}
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-emerald-500 flex items-center justify-center text-white font-black shadow-md group-hover:scale-105 transition-transform shrink-0">
                <Store className="w-5 h-5" />
              </div>
              {!isSidebarCollapsed && (
                <div className="overflow-hidden">
                  <div className="flex items-center gap-1.5">
                    <h1 className="text-base font-black text-white tracking-wide leading-none truncate">
                      BoutiquiNa
                    </h1>
                    <span className="text-[9px] font-black uppercase font-mono px-1.5 py-0.2 rounded-md bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shrink-0">
                      SaaS
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-0.5 font-medium truncate">
                    Multi-Boutiques
                  </p>
                </div>
              )}
            </Link>

            {/* Mobile close button */}
            <button
              type="button"
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-white rounded-lg lg:hidden"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Desktop Expand/Collapse Toggle Button */}
            {!isSidebarCollapsed && (
              <button
                type="button"
                onClick={toggleSidebarCollapsed}
                title="Réduire le menu"
                className="hidden lg:flex items-center justify-center p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Active Shop Selector Widget */}
          <ShopSelector isSidebarVariant={true} isCollapsed={isSidebarCollapsed} />
        </div>

        {/* Expand button bar if collapsed */}
        {isSidebarCollapsed && (
          <div className="px-3 pt-2 hidden lg:block">
            <button
              type="button"
              onClick={toggleSidebarCollapsed}
              title="Agrandir le menu"
              className="w-full py-1.5 bg-white/5 hover:bg-white/15 border border-white/10 text-slate-300 hover:text-white rounded-xl flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 text-emerald-400" />
            </button>
          </div>
        )}

        {/* Navigation links */}
        <div className="flex-1 overflow-y-auto p-2.5 space-y-4 scrollbar-thin scrollbar-thumb-white/10">
          {/* Main Dashboard Link */}
          <div>
            <SidebarLink
              label="Tableau de bord"
              path="/"
              icon={LayoutDashboard}
              isActive={currentPath === '/'}
              onClick={onClose}
              isCollapsed={isSidebarCollapsed}
            />
          </div>

          {/* Dynamic Sections from Config */}
          {navigationConfig.map((section) => (
            <SidebarSection
              key={section.title}
              section={section}
              currentPath={currentPath}
              onLinkClick={onClose}
              isCollapsed={isSidebarCollapsed}
            />
          ))}
        </div>

        {/* Footer Quick Action & Logout */}
        <div className="p-3 border-t border-white/10 space-y-2">
          {!isSidebarCollapsed ? (
            <>
              <button
                type="button"
                onClick={openOnboarding}
                className="w-full py-2 px-3 bg-indigo-600/30 hover:bg-indigo-600/50 border border-indigo-500/40 text-indigo-200 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4 text-emerald-400" />
                <span>Générer ma Boutique</span>
              </button>

              <button
                type="button"
                onClick={logout}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-rose-300 hover:bg-rose-500/10 hover:text-rose-200 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4 text-rose-400" />
                <span>Déconnexion</span>
              </button>
            </>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={openOnboarding}
                title="Générer une nouvelle Boutique"
                className="w-11 h-11 bg-indigo-600/30 hover:bg-indigo-600/50 border border-indigo-500/40 text-emerald-400 rounded-xl flex items-center justify-center transition-colors cursor-pointer"
              >
                <Plus className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={logout}
                title="Déconnexion"
                className="w-11 h-11 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-xl flex items-center justify-center transition-colors cursor-pointer"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};


