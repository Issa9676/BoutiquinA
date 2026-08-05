import React, { useState, useRef, useEffect } from 'react';
import {
  Store,
  ChevronDown,
  Plus,
  Check,
  Building2,
  Trash2,
  Sparkles,
  Globe,
  Tag,
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { Shop } from '../../types/shop';

interface ShopSelectorProps {
  isSidebarVariant?: boolean;
  isCollapsed?: boolean;
}

export const ShopSelector: React.FC<ShopSelectorProps> = ({
  isSidebarVariant,
  isCollapsed = false,
}) => {
  const { currentShop, shops, setCurrentShop, openOnboarding } = useShop();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectShop = (shop: Shop) => {
    setCurrentShop(shop);
    setIsOpen(false);
  };

  if (isSidebarVariant) {
    if (isCollapsed) {
      return (
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsOpen(!isOpen)}
            title={`Boutique active: ${currentShop.name}`}
            className="w-11 h-11 mx-auto bg-indigo-600/30 hover:bg-indigo-600/50 border border-indigo-400/30 rounded-xl flex items-center justify-center text-emerald-400 cursor-pointer transition-all shadow-sm"
          >
            <Store className="w-5 h-5" />
          </button>

          {isOpen && (
            <div className="absolute top-0 left-full ml-3 w-64 bg-[#0d1633] border border-white/20 rounded-2xl shadow-2xl p-2.5 z-50 space-y-2 text-white">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-1">
                Boutiques ({shops.length})
              </p>
              <div className="max-h-48 overflow-y-auto space-y-1">
                {shops.map((s) => {
                  const isSelected = s.id === currentShop.id;
                  return (
                    <div
                      key={s.id}
                      onClick={() => handleSelectShop(s)}
                      className={`p-2 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-indigo-600/40 border-indigo-500 text-white font-bold'
                          : 'border-transparent hover:bg-white/5 text-slate-300'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-xs truncate">{s.name}</p>
                        <p className="text-[10px] text-slate-400 capitalize">
                          {s.categoryLabel} ({s.currency})
                        </p>
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                    </div>
                  );
                })}
              </div>
              <button
                onClick={() => {
                  setIsOpen(false);
                  openOnboarding();
                }}
                className="w-full py-1.5 px-3 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Nouveau Shop
              </button>
            </div>
          )}
        </div>
      );
    }

    return (
      <div className="relative w-full" ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full p-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl flex items-center justify-between gap-2 transition-all cursor-pointer text-left"
        >
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-xl bg-indigo-500/30 border border-indigo-400/30 flex items-center justify-center text-emerald-400 shrink-0 font-bold">
              <Store className="w-4 h-4" />
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-white tracking-tight truncate">
                {currentShop.name}
              </p>
              <div className="flex items-center gap-1.5 text-[10px] text-slate-300">
                <span className="capitalize text-indigo-300 font-medium">
                  {currentShop.category}
                </span>
                <span>•</span>
                <span className="font-mono text-emerald-400 font-bold">
                  {currentShop.currency}
                </span>
              </div>
            </div>
          </div>
          <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-[#0d1633] border border-white/15 rounded-2xl shadow-2xl p-2 z-50 space-y-1.5 text-white">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 pt-1">
              Mes Boutiques ({shops.length})
            </p>

            <div className="max-h-48 overflow-y-auto space-y-1 pr-1 scrollbar-thin">
              {shops.map((s) => {
                const isSelected = s.id === currentShop.id;
                return (
                  <div
                    key={s.id}
                    onClick={() => handleSelectShop(s)}
                    className={`p-2 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-indigo-600/40 border-indigo-500/60 text-white font-bold'
                        : 'border-transparent hover:bg-white/5 text-slate-300'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-xs truncate">{s.name}</p>
                      <p className="text-[10px] text-slate-400 capitalize">
                        {s.categoryLabel} ({s.currency})
                      </p>
                    </div>
                    {isSelected && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => {
                setIsOpen(false);
                openOnboarding();
              }}
              className="w-full py-2 px-3 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Créer une Boutique
            </button>
          </div>
        )}
      </div>
    );
  }

  // Topbar variant
  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 rounded-2xl flex items-center gap-2.5 text-xs font-semibold text-slate-800 transition-all cursor-pointer shadow-2xs"
      >
        <div className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold">
          <Store className="w-3.5 h-3.5" />
        </div>
        <div className="text-left hidden sm:block">
          <p className="font-bold text-slate-900 leading-tight max-w-[130px] truncate">
            {currentShop.name}
          </p>
          <span className="text-[10px] text-indigo-600 font-semibold uppercase font-mono">
            {currentShop.currency}
          </span>
        </div>
        <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 p-2.5 z-50 space-y-2">
          <div className="p-2 bg-indigo-50/70 border border-indigo-100 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-indigo-950">{currentShop.name}</p>
              <p className="text-[10px] text-indigo-700 capitalize">
                {currentShop.categoryLabel} • {currentShop.city}
              </p>
            </div>
            <span className="px-2 py-0.5 bg-indigo-600 text-white rounded-full text-[10px] font-bold">
              {currentShop.plan}
            </span>
          </div>

          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 pt-1">
            Changer de Boutique ({shops.length})
          </div>

          <div className="max-h-52 overflow-y-auto space-y-1">
            {shops.map((s) => {
              const isSelected = s.id === currentShop.id;
              return (
                <div
                  key={s.id}
                  onClick={() => handleSelectShop(s)}
                  className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900 font-bold shadow-xs'
                      : 'border-slate-100 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div>
                    <p className="text-xs font-bold">{s.name}</p>
                    <p
                      className={`text-[10px] ${
                        isSelected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {s.city}, {s.country} • {s.currency}
                    </p>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-emerald-400" />}
                </div>
              );
            })}
          </div>

          <button
            onClick={() => {
              setIsOpen(false);
              openOnboarding();
            }}
            className="w-full py-2 px-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Créer une nouvelle Boutique
          </button>
        </div>
      )}
    </div>
  );
};
