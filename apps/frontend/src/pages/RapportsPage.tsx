import React, { useState } from 'react';
import { formatCurrency } from '../lib/formatCurrency';
import { Download, FileText, Calendar, Filter } from 'lucide-react';

export const RapportsPage: React.FC = () => {
  const [reportType, setReportType] = useState('ventes');
  const [period, setPeriod] = useState('ce_mois');

  const handleExport = () => {
    alert(`Export du rapport [${reportType.toUpperCase()}] pour la période [${period}] en cours...`);
    console.log('Exporting report', { reportType, period });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-xs border border-slate-100">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Génération de Rapports</h2>
          <p className="text-xs text-slate-500">Générez et exportez des états détaillés d'activité</p>
        </div>

        <button
          type="button"
          onClick={handleExport}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-all"
        >
          <Download className="w-4 h-4" />
          <span>Exporter le rapport (PDF/Excel)</span>
        </button>
      </div>

      {/* Selectors Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-4 rounded-xl border border-slate-100 shadow-xs">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Type de Rapport</label>
          <select
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
            className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
          >
            <option value="ventes">Rapport Global des Ventes</option>
            <option value="stock">État Général de l'Inventaire & Stock</option>
            <option value="finances">Bilan Financier & Recouvrement</option>
            <option value="clients">Rapport d'Activité Clients</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Période d'Analyse</label>
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
          >
            <option value="aujourdhui">Aujourd'hui</option>
            <option value="cette_semaine">Cette semaine</option>
            <option value="ce_mois">Ce mois-ci (Mai 2025)</option>
            <option value="trimestre">Dernier trimestre</option>
            <option value="annee">Année 2025</option>
          </select>
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Total Transactions</p>
          <p className="text-xl font-extrabold text-slate-900 mt-1">142 Ventes</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Chiffre d'Affaires Brut</p>
          <p className="text-xl font-extrabold text-blue-600 mt-1">{formatCurrency(3850000)}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Créances en cours</p>
          <p className="text-xl font-extrabold text-rose-600 mt-1">{formatCurrency(137000)}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Panier Moyen</p>
          <p className="text-xl font-extrabold text-emerald-600 mt-1">{formatCurrency(27110)}</p>
        </div>
      </div>

      {/* Report Preview Table */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-100 p-4 space-y-3">
        <h3 className="text-sm font-bold text-slate-800">Aperçu du Rapport Généré</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-100">
              <tr>
                <th className="px-4 py-3">Période / Date</th>
                <th className="px-4 py-3">Nb Transactions</th>
                <th className="px-4 py-3">Encaissements</th>
                <th className="px-4 py-3">Crédits</th>
                <th className="px-4 py-3">Total CA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-800">12 Mai - 18 Mai 2025</td>
                <td className="px-4 py-3">48</td>
                <td className="px-4 py-3 font-extrabold text-emerald-600">{formatCurrency(715000)}</td>
                <td className="px-4 py-3 font-bold text-rose-600">{formatCurrency(140000)}</td>
                <td className="px-4 py-3 font-extrabold text-blue-600">{formatCurrency(855000)}</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-800">05 Mai - 11 Mai 2025</td>
                <td className="px-4 py-3">52</td>
                <td className="px-4 py-3 font-extrabold text-emerald-600">{formatCurrency(920000)}</td>
                <td className="px-4 py-3 font-bold text-rose-600">{formatCurrency(80000)}</td>
                <td className="px-4 py-3 font-extrabold text-blue-600">{formatCurrency(1000000)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
