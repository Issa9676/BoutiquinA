import React, { useState } from 'react';
import { mockClients } from '../data/mockClients';
import { Client } from '../types/client';
import { formatCurrency } from '../lib/formatCurrency';
import { SearchInput } from '../components/ui/SearchInput';
import { DataTable, Column } from '../components/ui/DataTable';
import { Modal } from '../components/ui/Modal';
import { FormField } from '../components/ui/FormField';
import { UserPlus, User, Phone, MapPin, Mail, ShoppingBag, CreditCard } from 'lucide-react';

export const ClientsPage: React.FC = () => {
  const [clients, setClients] = useState<Client[]>(mockClients);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  // New Client Form
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');

  const filteredClients = clients.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search)
  );

  const handleAddClient = (e: React.FormEvent) => {
    e.preventDefault();
    const newClient: Client = {
      id: `cli-${Date.now()}`,
      name,
      phone,
      address,
      email,
      totalPurchasesCount: 0,
      totalSpent: 0,
      currentDebt: 0,
      lastPurchaseDate: 'Jamais',
    };
    setClients([newClient, ...clients]);
    setIsModalOpen(false);
    setName('');
    setPhone('');
    setAddress('');
    setEmail('');
  };

  const columns: Column<Client>[] = [
    {
      header: 'Nom du Client',
      accessorKey: 'name',
      sortable: true,
      cell: (row) => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 font-bold flex items-center justify-center shrink-0">
            {row.name.substring(0, 2).toUpperCase()}
          </div>
          <div>
            <p className="font-bold text-slate-800 text-xs">{row.name}</p>
            {row.email && <p className="text-[10px] text-slate-400">{row.email}</p>}
          </div>
        </div>
      ),
    },
    {
      header: 'Téléphone',
      accessorKey: 'phone',
      cell: (row) => <span className="text-slate-700 font-medium text-xs">{row.phone}</span>,
    },
    {
      header: 'Nombre d\'achats',
      accessorKey: 'totalPurchasesCount',
      sortable: true,
      cell: (row) => (
        <span className="font-bold text-slate-800">
          {row.totalPurchasesCount} <span className="text-[10px] font-normal text-slate-400">commandes</span>
        </span>
      ),
    },
    {
      header: 'Total dépensé',
      accessorKey: 'totalSpent',
      sortable: true,
      cell: (row) => <span className="font-extrabold text-blue-600">{formatCurrency(row.totalSpent)}</span>,
    },
    {
      header: 'Dette actuelle',
      accessorKey: 'currentDebt',
      sortable: true,
      cell: (row) => (
        <span className={`font-extrabold ${row.currentDebt > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
          {formatCurrency(row.currentDebt)}
        </span>
      ),
    },
    {
      header: 'Dernier achat',
      accessorKey: 'lastPurchaseDate',
      cell: (row) => <span className="text-slate-500 text-xs">{row.lastPurchaseDate}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-xs border border-slate-100">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Gestion des Clients</h2>
          <p className="text-xs text-slate-500">Base de données des acheteurs et répertoires de créances</p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-all"
        >
          <UserPlus className="w-4 h-4" />
          <span>Ajouter un client</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Rechercher par nom ou numéro de téléphone..."
          className="w-full sm:max-w-md"
        />
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-100 p-4">
        <DataTable
          columns={columns}
          data={filteredClients}
          keyExtractor={(item) => item.id}
          onRowClick={(row) => setSelectedClient(row)}
          itemsPerPage={8}
        />
      </div>

      {/* Add Client Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Ajouter un nouveau client"
        subtitle="Renseignez les coordonnées de la fiche client"
      >
        <form onSubmit={handleAddClient} className="space-y-4">
          <FormField label="Nom complet / Raison sociale" required>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Samba Kane Transports"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-purple-500"
              required
            />
          </FormField>

          <FormField label="Téléphone" required>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Ex: +221 77 123 45 67"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-purple-500"
              required
            />
          </FormField>

          <FormField label="Adresse">
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Ex: Dakar, Medina Rue 22"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-purple-500"
            />
          </FormField>

          <FormField label="Email (Optionnel)">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="client@domaine.sn"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-purple-500"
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
              className="px-4 py-2 text-xs font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-lg shadow-sm"
            >
              Enregistrer le client
            </button>
          </div>
        </form>
      </Modal>

      {/* Client Profile Modal */}
      {selectedClient && (
        <Modal
          isOpen={!!selectedClient}
          onClose={() => setSelectedClient(null)}
          title={`Fiche Client : ${selectedClient.name}`}
          subtitle={`Inscrit avec ${selectedClient.totalPurchasesCount} achats effectués`}
        >
          <div className="space-y-4 text-xs">
            <div className="p-3 bg-purple-50/50 rounded-xl space-y-2 border border-purple-100">
              <div className="flex items-center gap-2 text-slate-700">
                <Phone className="w-4 h-4 text-purple-600" />
                <span className="font-bold">{selectedClient.phone}</span>
              </div>
              {selectedClient.address && (
                <div className="flex items-center gap-2 text-slate-700">
                  <MapPin className="w-4 h-4 text-purple-600" />
                  <span>{selectedClient.address}</span>
                </div>
              )}
              {selectedClient.email && (
                <div className="flex items-center gap-2 text-slate-700">
                  <Mail className="w-4 h-4 text-purple-600" />
                  <span>{selectedClient.email}</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Total Dépensé</p>
                <p className="text-base font-extrabold text-blue-600 mt-0.5">
                  {formatCurrency(selectedClient.totalSpent)}
                </p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Dette en cours</p>
                <p className={`text-base font-extrabold mt-0.5 ${selectedClient.currentDebt > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                  {formatCurrency(selectedClient.currentDebt)}
                </p>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
