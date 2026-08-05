import React from 'react';
import { Card, CardHeader } from '../components/ui/Card';
import { formatCurrency } from '../lib/formatCurrency';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { TrendingUp, DollarSign, ShoppingBag, Percent } from 'lucide-react';

const categoryData = [
  { name: 'Seaux & Récipients', value: 420000 },
  { name: 'Moteurs & Pièces', value: 680000 },
  { name: 'Accessoires & Joints', value: 180000 },
  { name: 'Filtres', value: 240000 },
  { name: 'Lubrifiants', value: 310000 },
];

const topClientsData = [
  { name: 'Samba Kane Transports', total: 1250000 },
  { name: 'Garage Moderne Mbour', total: 680000 },
  { name: 'Entreprise BA & Frères', total: 520000 },
  { name: 'Mamadou Diallo', total: 345000 },
];

const monthlyComparisonData = [
  { month: 'Jan', ca: 2400 },
  { month: 'Fév', ca: 2900 },
  { month: 'Mar', ca: 3100 },
  { month: 'Avr', ca: 3600 },
  { month: 'Mai', ca: 4100 },
];

const COLORS = ['#2563EB', '#16A34A', '#F97316', '#7C3AED', '#0D9488'];

export const StatistiquesPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded-xl shadow-xs border border-slate-100">
        <h2 className="text-lg font-bold text-slate-900">Statistiques & Performances</h2>
        <p className="text-xs text-slate-500">Analyses visuelles approfondies de votre commerce</p>
      </div>

      {/* Synthesis Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">CA Total Période</p>
            <p className="text-xl font-extrabold text-blue-600 mt-0.5">{formatCurrency(4100000)}</p>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Marge Moyenne</p>
            <p className="text-xl font-extrabold text-emerald-600 mt-0.5">32.4 %</p>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <Percent className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Panier Moyen</p>
            <p className="text-xl font-extrabold text-purple-600 mt-0.5">{formatCurrency(28800)}</p>
          </div>
          <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
            <ShoppingBag className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Taux de Croissance</p>
            <p className="text-xl font-extrabold text-amber-600 mt-0.5">+14.2 %</p>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Breakdown Pie Chart */}
        <Card className="h-80 flex flex-col justify-between">
          <CardHeader title="Répartition par Catégorie de Produit" subtitle="Volume des ventes par famille d'articles" />
          <div className="w-full h-60">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
                  {categoryData.map((e, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(val: number) => formatCurrency(val)} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Monthly Comparison Bar Chart */}
        <Card className="h-80 flex flex-col justify-between">
          <CardHeader title="Comparaison Mois par Mois (K FCFA)" subtitle="Évolution du chiffre d'affaires mensuel" />
          <div className="w-full h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyComparisonData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip formatter={(val: number) => `${val}K FCFA`} />
                <Bar dataKey="ca" fill="#2563EB" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Top Clients Horizontal Bar */}
        <Card className="lg:col-span-2 h-80 flex flex-col justify-between">
          <CardHeader title="Top Clients par Montant Dépensé" subtitle="Les plus grands contributeurs au chiffre d'affaires" />
          <div className="w-full h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={topClientsData} margin={{ left: 80 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11 }} tickFormatter={(v) => `${v / 1000}K`} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={140} />
                <Tooltip formatter={(val: number) => formatCurrency(val)} />
                <Bar dataKey="total" fill="#16A34A" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};
