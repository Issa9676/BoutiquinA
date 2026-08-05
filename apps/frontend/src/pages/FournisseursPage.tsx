import React, { useState } from 'react';
import { mockSuppliers } from '../data/mockClients';
import { Supplier } from '../types/supplier';
import { formatCurrency } from '../lib/formatCurrency';
import { SearchInput } from '../components/ui/SearchInput';
import { DataTable, Column } from '../components/ui/DataTable';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Modal } from '../components/ui/Modal';
import { FormField } from '../components/ui/FormField';
import { Truck, Plus, Phone, Mail, UserCheck } from 'lucide-react';

export const FournisseursPage: React.FC = () => {
  const [suppliers, setSuppliers] = useState<Supplier[]>(mockSuppliers);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('');

  const filteredSuppliers = suppliers.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.contact.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddSupplier = (e: React.FormEvent) => {
    e.preventDefault();
    const newSup: Supplier = {
      id: `sup-${Date.now()}`,
      name,
      contact,
      phone,
      email,
      suppliedProducts: [category || 'Pièces détachées'],
      totalPurchasesAmount: 0,
      paymentStatus: 'À jour',
    };
    setSuppliers([newSup, ...suppliers]);
    setIsModalOpen(false);
    setName('');
    setContact('');
    setPhone('');
    setEmail('');
  };

  const columns: Column<Supplier>[] = [
    {
      header: 'Fournisseur',
      accessorKey: 'name',
      sortable: true,
      cell: (row) => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 font-bold flex items-center justify-center shrink-0 border border-amber-100">
            <Truck className="w-4 h-4" />
          </div>
          <div>
            <p className="font-bold text-slate-800 text-xs">{row.name}</p>
            <p className="text-[10px] text-slate-400">Contact: {row.contact}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Téléphone',
      accessorKey: 'phone',
      cell: (row) => <span className="text-slate-700 text-xs font-medium">{row.phone}</span>,
    },
    {
      header: 'Gammes fournies',
      cell: (row) => (
        <div className="flex flex-wrap gap-1">
          {row.suppliedProducts.map((p, i) => (
            <span key={i} className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-700">
              {p}
            </span>
          ))}
        </div>
      ),
    },
    {
      header: 'Total des Achats',
      accessorKey: 'totalPurchasesAmount',
      sortable: true,
      cell: (row) => <span className="font-extrabold text-slate-900">{formatCurrency(row.totalPurchasesAmount)}</span>,
    },
    {
      header: 'Statut Paiement',
      accessorKey: 'paymentStatus',
      cell: (row) => <StatusBadge status={row.paymentStatus} />,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-xs border border-slate-100">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Fournisseurs & Partenaires</h2>
          <p className="text-xs text-slate-500">Gestion de vos partenaires d'approvisionnement</p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Ajouter un fournisseur</span>
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Rechercher par nom de société ou contact..."
          className="w-full sm:max-w-md"
        />
      </div>

      <div className="bg-white rounded-xl shadow-xs border border-slate-100 p-4">
        <DataTable
          columns={columns}
          data={filteredSuppliers}
          keyExtractor={(item) => item.id}
          onRowClick={(row) => setSelectedSupplier(row)}
          itemsPerPage={8}
        />
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Ajouter un fournisseur"
        subtitle="Renseignez la fiche société du nouveau fournisseur"
      >
        <form onSubmit={handleAddSupplier} className="space-y-4">
          <FormField label="Nom de l'entreprise" required>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: SOTRA-Pièces SARL"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-amber-500"
              required
            />
          </FormField>

          <FormField label="Nom de la personne contact" required>
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Ex: M. Cheikh Diop"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-amber-500"
              required
            />
          </FormField>

          <FormField label="Téléphone" required>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Ex: +221 33 821 00 11"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-amber-500"
              required
            />
          </FormField>

          <FormField label="Gamme de produits fournis">
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Ex: Moteurs & Pièces, Filtres"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-amber-500"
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
              className="px-4 py-2 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-lg shadow-sm"
            >
              Créer la fiche
            </button>
          </div>
        </form>
      </Modal>

      {selectedSupplier && (
        <Modal
          isOpen={!!selectedSupplier}
          onClose={() => setSelectedSupplier(null)}
          title={selectedSupplier.name}
          subtitle={`Représenté par ${selectedSupplier.contact}`}
        >
          <div className="space-y-3 text-xs">
            <div className="p-3 bg-amber-50 rounded-xl space-y-2 border border-amber-100">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-600" />
                <span className="font-bold text-slate-800">{selectedSupplier.phone}</span>
              </div>
              {selectedSupplier.email && (
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-amber-600" />
                  <span className="text-slate-700">{selectedSupplier.email}</span>
                </div>
              )}
            </div>

            <div className="flex justify-between p-3 bg-slate-50 rounded-xl border border-slate-100 font-bold">
              <span>Total Achats Réalisés:</span>
              <span className="text-amber-600">{formatCurrency(selectedSupplier.totalPurchasesAmount)}</span>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
