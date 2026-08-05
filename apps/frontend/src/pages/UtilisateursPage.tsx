import React, { useState } from 'react';
import { mockUsers } from '../data/mockClients';
import { User, UserRole } from '../types/user';
import { DataTable, Column } from '../components/ui/DataTable';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Modal } from '../components/ui/Modal';
import { FormField } from '../components/ui/FormField';
import { Avatar } from '../components/ui/Avatar';
import { UserCog, Plus, Shield } from 'lucide-react';

export const UtilisateursPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('Vendeur');

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    const initials = name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2) || 'US';

    const newUser: User = {
      id: `usr-${Date.now()}`,
      name,
      email,
      role,
      status: 'Actif',
      lastLogin: 'Jamais',
      avatarInitials: initials,
    };

    setUsers([newUser, ...users]);
    setIsModalOpen(false);
    setName('');
    setEmail('');
  };

  const columns: Column<User>[] = [
    {
      header: 'Utilisateur',
      accessorKey: 'name',
      sortable: true,
      cell: (row) => (
        <div className="flex items-center gap-2.5">
          <Avatar initials={row.avatarInitials} size="sm" />
          <div>
            <p className="font-bold text-slate-800 text-xs">{row.name}</p>
            <p className="text-[10px] text-slate-400">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Rôle',
      accessorKey: 'role',
      sortable: true,
      cell: (row) => (
        <span className="inline-flex items-center gap-1 font-bold text-xs px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-100">
          <Shield className="w-3 h-3 text-blue-600" /> {row.role}
        </span>
      ),
    },
    {
      header: 'Statut',
      accessorKey: 'status',
      cell: (row) => <StatusBadge status={row.status} />,
    },
    {
      header: 'Dernière connexion',
      accessorKey: 'lastLogin',
      cell: (row) => <span className="text-slate-500 text-xs">{row.lastLogin}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-xs border border-slate-100">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Utilisateurs & Droits d'accès</h2>
          <p className="text-xs text-slate-500">Gestion des comptes et rôles de votre personnel</p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Ajouter un utilisateur</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-xs border border-slate-100 p-4">
        <DataTable
          columns={columns}
          data={users}
          keyExtractor={(item) => item.id}
          itemsPerPage={8}
        />
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Ajouter un nouvel utilisateur"
        subtitle="Créez un identifiant d'accès au système"
      >
        <form onSubmit={handleAddUser} className="space-y-4">
          <FormField label="Nom complet" required>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Ibrahima Ndiaye"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
          </FormField>

          <FormField label="Adresse Email" required>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="indiaye@boutiquina.sn"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
          </FormField>

          <FormField label="Rôle du système" required>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
            >
              <option value="Vendeur">Vendeur (Saisie ventes & encaissements)</option>
              <option value="Gestionnaire stock">Gestionnaire stock (Saisie réceptions & ajustements)</option>
              <option value="Admin">Admin (Accès complet & paramètres)</option>
            </select>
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
              Créer le compte
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
