import React, { useState } from 'react';
import { mockPayments } from '../data/mockClients';
import { Payment, PaymentType, PaymentMethod } from '../types/payment';
import { formatCurrency } from '../lib/formatCurrency';
import { FilterDropdown } from '../components/ui/FilterDropdown';
import { DataTable, Column } from '../components/ui/DataTable';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Modal } from '../components/ui/Modal';
import { FormField } from '../components/ui/FormField';
import { Banknote, Plus } from 'lucide-react';

export const PaiementsPage: React.FC = () => {
  const [payments, setPayments] = useState<Payment[]>(mockPayments);
  const [typeFilter, setTypeFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form state
  const [type, setType] = useState<PaymentType>('Reçu client');
  const [entityName, setEntityName] = useState('');
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<PaymentMethod>('Espèces');
  const [notes, setNotes] = useState('');

  const filteredPayments = payments.filter((p) => {
    if (typeFilter === 'all') return true;
    return p.type === typeFilter;
  });

  const handleAddPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const newPay: Payment = {
      id: `pay-${Date.now()}`,
      reference: `PAY-2025-0${Math.floor(Math.random() * 90 + 10)}`,
      type,
      entityName,
      amount: parseFloat(amount) || 0,
      method,
      date: new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      notes,
    };
    setPayments([newPay, ...payments]);
    setIsModalOpen(false);
  };

  const columns: Column<Payment>[] = [
    {
      header: 'Référence',
      accessorKey: 'reference',
      sortable: true,
      cell: (row) => <span className="font-bold text-slate-800 text-xs">{row.reference}</span>,
    },
    {
      header: 'Type de mouvement',
      accessorKey: 'type',
      cell: (row) => (
        <span
          className={`font-bold text-xs ${
            row.type === 'Reçu client' ? 'text-emerald-600' : 'text-amber-600'
          }`}
        >
          {row.type}
        </span>
      ),
    },
    {
      header: 'Partie prenante',
      accessorKey: 'entityName',
      sortable: true,
      cell: (row) => <span className="font-bold text-slate-800">{row.entityName}</span>,
    },
    {
      header: 'Montant',
      accessorKey: 'amount',
      sortable: true,
      cell: (row) => (
        <span
          className={`font-extrabold ${
            row.type === 'Reçu client' ? 'text-emerald-600' : 'text-slate-900'
          }`}
        >
          {formatCurrency(row.amount)}
        </span>
      ),
    },
    {
      header: 'Moyen de paiement',
      accessorKey: 'method',
      cell: (row) => <StatusBadge status={row.method} />,
    },
    {
      header: 'Date & Heure',
      accessorKey: 'date',
      sortable: true,
      cell: (row) => <span className="text-slate-500 text-xs">{row.date}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-xs border border-slate-100">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Historique des Paiements</h2>
          <p className="text-xs text-slate-500">Flux de trésorerie entrants et sortants</p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Enregistrer un paiement</span>
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs flex justify-end">
        <FilterDropdown
          label="Type de flux"
          value={typeFilter}
          onChange={setTypeFilter}
          options={[
            { label: 'Tous les flux', value: 'all' },
            { label: 'Reçu client', value: 'Reçu client' },
            { label: 'Envoyé fournisseur', value: 'Envoyé fournisseur' },
          ]}
        />
      </div>

      <div className="bg-white rounded-xl shadow-xs border border-slate-100 p-4">
        <DataTable
          columns={columns}
          data={filteredPayments}
          keyExtractor={(item) => item.id}
          itemsPerPage={8}
        />
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Enregistrer un nouveau règlement"
        subtitle="Entrée ou sortie de fonds en caisse / banque"
      >
        <form onSubmit={handleAddPayment} className="space-y-4">
          <FormField label="Type de flux" required>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as PaymentType)}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
            >
              <option value="Reçu client">Reçu client (Entrée +)</option>
              <option value="Envoyé fournisseur">Envoyé fournisseur (Sortie -)</option>
            </select>
          </FormField>

          <FormField label="Nom du tiers / Organisme" required>
            <input
              type="text"
              value={entityName}
              onChange={(e) => setEntityName(e.target.value)}
              placeholder="Ex: Mamadou Diallo ou SOTRA-Pièces"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
          </FormField>

          <div className="grid grid-cols-2 gap-3">
            <FormField label="Montant (FCFA)" required>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Ex: 50000"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                required
              />
            </FormField>

            <FormField label="Moyen de paiement" required>
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value as PaymentMethod)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              >
                <option value="Espèces">Espèces</option>
                <option value="Mobile Money">Mobile Money</option>
                <option value="Virement">Virement bancaire</option>
                <option value="Chèque">Chèque</option>
              </select>
            </FormField>
          </div>

          <FormField label="Note ou référence de pièce">
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ex: Reçu n°049"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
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
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm"
            >
              Valider le paiement
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
