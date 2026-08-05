import React from 'react';
import { ShoppingCart, PackagePlus, ShoppingBag, FileBarChart, UserPlus } from 'lucide-react';

interface QuickActionsBarProps {
  onAction?: (actionKey: string) => void;
}

export const QuickActionsBar: React.FC<QuickActionsBarProps> = ({ onAction }) => {
  const actions = [
    {
      key: 'new_sale',
      title: 'Nouvelle vente',
      subtitle: 'Enregistrer une transaction',
      icon: ShoppingCart,
      color: 'bg-blue-600 hover:bg-blue-700 text-white',
      badgeBg: 'bg-white/20 text-white',
    },
    {
      key: 'add_product',
      title: 'Ajouter un produit',
      subtitle: 'Créer une fiche article',
      icon: PackagePlus,
      color: 'bg-emerald-600 hover:bg-emerald-700 text-white',
      badgeBg: 'bg-white/20 text-white',
    },
    {
      key: 'new_purchase',
      title: 'Achat / Approvis.',
      subtitle: 'Commande fournisseur',
      icon: ShoppingBag,
      color: 'bg-amber-600 hover:bg-amber-700 text-white',
      badgeBg: 'bg-white/20 text-white',
    },
    {
      key: 'view_report',
      title: 'Rapport de vente',
      subtitle: 'Exporter le bilan',
      icon: FileBarChart,
      color: 'bg-purple-600 hover:bg-purple-700 text-white',
      badgeBg: 'bg-white/20 text-white',
    },
    {
      key: 'add_client',
      title: 'Ajouter un client',
      subtitle: 'Nouvelle fiche client',
      icon: UserPlus,
      color: 'bg-teal-600 hover:bg-teal-700 text-white',
      badgeBg: 'bg-white/20 text-white',
    },
  ];

  return (
    <div className="space-y-2">
      <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Actions rapides</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {actions.map((act) => {
          const IconComp = act.icon;
          return (
            <button
              key={act.key}
              type="button"
              onClick={() => onAction?.(act.key)}
              className={`flex items-center gap-3 p-3.5 rounded-xl font-medium shadow-xs transition-all hover:scale-[1.02] hover:shadow-md text-left ${act.color}`}
            >
              <div className={`p-2.5 rounded-lg shrink-0 ${act.badgeBg}`}>
                <IconComp className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold leading-tight truncate">{act.title}</p>
                <p className="text-[10px] opacity-80 mt-0.5 truncate">{act.subtitle}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
