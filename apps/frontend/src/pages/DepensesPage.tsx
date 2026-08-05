import React, { useState } from 'react';
import { mockExpenses } from '../data/mockClients';
import { Expense } from '../types/expense';
import { formatCurrency } from '../lib/formatCurrency';
import { DataTable, Column } from '../components/ui/DataTable';
import { Modal } from '../components/ui/Modal';
import { FormField } from '../components/ui/FormField';
import { Card, CardHeader } from '../components/ui/Card';
import { Plus, Receipt } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export const DepensesPage: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>(mockExpenses);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [category, setCategory] = useState<Expense['category']>('Loyer');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const newExp: Expense = {
      id: `exp-${Date.now()}`,
      category,
      description,
      amount: parseFloat(amount) || 0,
      date: new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }),
      author: 'Admin',
    };

    setExpenses([newExp, ...expenses]);
    setIsModalOpen(false);
    setDescription('');
    setAmount('');
  };

  // Group by category for pie chart
  const chartData = React.useMemo(() => {
    const map: Record<string, number> = {};
    expenses.forEach((exp) => {
      map[exp.category] = (map[exp.category] || 0) + exp.amount;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [expenses]);

  const COLORS = ['#2563EB', '#F97316', '#7C3AED', '#16A34A', '#DC2626', '#0D9488'];

  const columns: Column<Expense>[] = [
    {
      header: 'Catégorie',
      accessorKey: 'category',
      sortable: true,
      cell: (row) => (
        <span className="px-2.5 py-1 rounded-md bg-slate-100 font-bold text-slate-700 text-xs">
          {row.category}
        </span>
      ),
    },
    {
      header: 'Description',
      accessorKey: 'description',
      cell: (row) => <span className="font-semibold text-slate-800 text-xs">{row.description}</span>,
    },
    {
      header: 'Montant',
      accessorKey: 'amount',
      sortable: true,
      cell: (row) => <span className="font-extrabold text-rose-600">{formatCurrency(row.amount)}</span>,
    },
    {
      header: 'Date',
      accessorKey: 'date',
      sortable: true,
      cell: (row) => <span className="text-slate-500 text-xs">{row.date}</span>,
    },
    {
      header: 'Auteur',
      accessorKey: 'author',
      cell: (row) => <span className="text-slate-400 text-xs">{row.author}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-xs border border-slate-100">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Dépenses Opérationnelles</h2>
          <p className="text-xs text-slate-500">Suivi des charges d'exploitation du magasin</p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Ajouter une dépense</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Category breakdown chart */}
        <div className="lg:col-span-1">
          <Card className="h-full flex flex-col justify-between">
            <CardHeader title="Répartition des dépenses" subtitle="Par catégorie de charge" />
            <div className="w-full h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => formatCurrency(value)} />
                  <Legend wrapperStyle={{ fontSize: 10 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Expenses Table */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-xs border border-slate-100 p-4">
            <DataTable
              columns={columns}
              data={expenses}
              keyExtractor={(item) => item.id}
              itemsPerPage={6}
            />
          </div>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Enregistrer une dépense"
        subtitle="Saisissez les informations du frais engagé"
      >
        <form onSubmit={handleAddExpense} className="space-y-4">
          <FormField label="Catégorie" required>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-rose-500"
            >
              <option value="Loyer">Loyer magasin</option>
              <option value="Électricité & Eau">Électricité & Eau (Senelec/SDE)</option>
              <option value="Transport">Transport / Logistique</option>
              <option value="Salaires">Salaires & Primes</option>
              <option value="Entretien">Entretien & Réparations</option>
              <option value="Divers">Divers</option>
            </select>
          </FormField>

          <FormField label="Description du frais" required>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ex: Facture d'électricité mai"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-rose-500"
              required
            />
          </FormField>

          <FormField label="Montant (FCFA)" required>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Ex: 15000"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-rose-500"
              required
            />
          </FormField>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-lg shadow-sm"
            >
              Enregistrer
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
