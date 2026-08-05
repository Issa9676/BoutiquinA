import React, { useState } from 'react';
import { FormField } from '../components/ui/FormField';
import { Settings, Store, Shield, Bell, Save } from 'lucide-react';

export const ParametresPage: React.FC = () => {
  const [shopName, setShopName] = useState('BoutiquiNa - Pièces de détachées');
  const [shopPhone, setShopPhone] = useState('+221 33 800 00 00');
  const [shopAddress, setShopAddress] = useState('Avenue Lamine Gueye, Dakar, Sénégal');
  const [currency, setCurrency] = useState('FCFA');
  const [lowStockThreshold, setLowStockThreshold] = useState('10');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Paramètres enregistrés avec succès !');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded-xl shadow-xs border border-slate-100">
        <h2 className="text-lg font-bold text-slate-900">Paramètres Généraux</h2>
        <p className="text-xs text-slate-500">Configuration de la boutique et préférences système</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Shop Info Section */}
        <div className="bg-white p-5 rounded-xl shadow-xs border border-slate-100 space-y-4">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-3">
            <Store className="w-4 h-4 text-blue-600" />
            <span>Informations de la Boutique</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Nom Commercial" required>
              <input
                type="text"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                required
              />
            </FormField>

            <FormField label="Téléphone officiel" required>
              <input
                type="text"
                value={shopPhone}
                onChange={(e) => setShopPhone(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                required
              />
            </FormField>
          </div>

          <FormField label="Adresse physique" required>
            <input
              type="text"
              value={shopAddress}
              onChange={(e) => setShopAddress(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
          </FormField>
        </div>

        {/* Preferences Section */}
        <div className="bg-white p-5 rounded-xl shadow-xs border border-slate-100 space-y-4">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-3">
            <Bell className="w-4 h-4 text-amber-600" />
            <span>Préférences & Alertes Stock</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Devise de la boutique">
              <input
                type="text"
                value={currency}
                disabled
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-slate-50 font-bold text-slate-600 cursor-not-allowed"
              />
            </FormField>

            <FormField label="Seuil d'alerte par défaut (Stock faible)">
              <input
                type="number"
                value={lowStockThreshold}
                onChange={(e) => setLowStockThreshold(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </FormField>
          </div>
        </div>

        {/* Security Section */}
        <div className="bg-white p-5 rounded-xl shadow-xs border border-slate-100 space-y-4">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-3">
            <Shield className="w-4 h-4 text-rose-600" />
            <span>Sécurité & Mot de passe</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Ancien mot de passe">
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </FormField>

            <FormField label="Nouveau mot de passe">
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </FormField>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow-sm transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Enregistrer tous les changements</span>
          </button>
        </div>
      </form>
    </div>
  );
};
