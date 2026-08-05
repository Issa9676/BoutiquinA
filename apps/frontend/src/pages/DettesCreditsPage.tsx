import React, { useState } from 'react';
import { mockClientDebts, mockSupplierCredits } from '../data/mockClientDebts';
import { Debt } from '../types/debt';
import { formatCurrency } from '../lib/formatCurrency';
import { DataTable, Column } from '../components/ui/DataTable';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Modal } from '../components/ui/Modal';
import { FormField } from '../components/ui/FormField';
import { CreditCard, Wallet, ArrowUpRight, ArrowDownLeft, DollarSign } from 'lucide-react';

export const DettesCreditsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'client' | 'supplier'>('client');
  const [clientDebts, setClientDebts] = useState<Debt[]>(mockClientDebts);
  const [supplierCredits, setSupplierCredits] = useState<Debt[]>(mockSupplierCredits);
  const [selectedDebt, setSelectedDebt] = useState<Debt | null>(null);
  const [paymentAmount, setPaymentAmount] = useState('');

  const totalClientDebts = clientDebts.reduce((sum, d) => sum + d.amountDue, 0);
  const totalSupplierCredits = supplierCredits.reduce((sum, c) => sum + c.amountDue, 0);

  const handleRecordPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDebt) return;
    const paid = parseFloat(paymentAmount) || 0;

    const updater = (list: Debt[]) =>
      list.map((d) => {
        if (d.id === selectedDebt.id) {
          const remaining = Math.max(0, d.amountDue - paid);
          return {
            ...d,
            amountDue: remaining,
            status: remaining === 0 ? ('À jour' as const) : ('Partiel' as const),
            lastMovementDate: `Paiement de ${formatCurrency(paid)} le ${new Date().toLocaleDateString('fr-FR')}`,
          };
        }
        return d;
      });

    if (activeTab === 'client') setClientDebts(updater(clientDebts));
    else setSupplierCredits(updater(supplierCredits));

    setSelectedDebt(null);
    setPaymentAmount('');
    alert('Paiement enregistré !');
  };

  const currentData = activeTab === 'client' ? clientDebts : supplierCredits;

  const columns: Column<Debt>[] = [
    {
      header: activeTab === 'client' ? 'Client' : 'Fournisseur',
      accessorKey: 'entityName',
      sortable: true,
      cell: (row) => <span className="font-bold text-slate-800 text-xs">{row.entityName}</span>,
    },
    {
      header: 'Montant Dû',
      accessorKey: 'amountDue',
      sortable: true,
      cell: (row) => (
        <span className={`font-extrabold ${activeTab === 'client' ? 'text-rose-600' : 'text-amber-600'}`}>
          {formatCurrency(row.amountDue)}
        </span>
      ),
    },
    {
      header: 'Statut',
      accessorKey: 'status',
      cell: (row) => <StatusBadge status={row.status} />,
    },
    {
      header: 'Date d\'échéance',
      accessorKey: 'dueDate',
      sortable: true,
      cell: (row) => <span className="text-slate-600 text-xs font-semibold">{row.dueDate}</span>,
    },
    {
      header: 'Dernier mouvement',
      accessorKey: 'lastMovementDate',
      cell: (row) => <span className="text-slate-400 text-[11px]">{row.lastMovementDate}</span>,
    },
    {
      header: 'Action',
      cell: (row) => (
        <button
          type="button"
          onClick={() => setSelectedDebt(row)}
          className="px-2.5 py-1 text-[11px] font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-100"
        >
          Enregistrer paiement
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-4 rounded-xl shadow-xs border border-slate-100">
        <h2 className="text-lg font-bold text-slate-900">Dettes & Crédits</h2>
        <p className="text-xs text-slate-500">Suivi des créances clients et des engagements envers les fournisseurs</p>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase">Total Créances Clients (Ce qu'on nous doit)</span>
            <h3 className="text-2xl font-extrabold text-rose-600 mt-1">{formatCurrency(totalClientDebts)}</h3>
          </div>
          <div className="p-3 bg-rose-50 text-rose-600 rounded-xl">
            <ArrowDownLeft className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase">Total Crédits Fournisseurs (Ce qu'on doit)</span>
            <h3 className="text-2xl font-extrabold text-amber-600 mt-1">{formatCurrency(totalSupplierCredits)}</h3>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
            <ArrowUpRight className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-100 p-4 space-y-4">
        <div className="flex border-b border-slate-100 gap-4">
          <button
            type="button"
            onClick={() => setActiveTab('client')}
            className={`pb-3 text-xs font-bold border-b-2 transition-all ${
              activeTab === 'client'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            Dettes Clients ({clientDebts.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('supplier')}
            className={`pb-3 text-xs font-bold border-b-2 transition-all ${
              activeTab === 'supplier'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            Crédits Fournisseurs ({supplierCredits.length})
          </button>
        </div>

        <DataTable
          columns={columns}
          data={currentData}
          keyExtractor={(item) => item.id}
          itemsPerPage={8}
        />
      </div>

      {/* Payment Modal */}
      {selectedDebt && (
        <Modal
          isOpen={!!selectedDebt}
          onClose={() => setSelectedDebt(null)}
          title={`Enregistrer un Paiement - ${selectedDebt.entityName}`}
          subtitle={`Reste à régler: ${formatCurrency(selectedDebt.amountDue)}`}
        >
          <form onSubmit={handleRecordPayment} className="space-y-4">
            <FormField label="Montant versé (FCFA)" required>
              <input
                type="number"
                max={selectedDebt.amountDue}
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(e.target.value)}
                placeholder={`Ex: ${selectedDebt.amountDue}`}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                required
              />
            </FormField>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedDebt(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm"
              >
                Valider le versement
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
