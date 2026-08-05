import React, { useState } from 'react';
import {
  ShieldCheck,
  Shield,
  Plus,
  Users,
  Check,
  X,
  Lock,
  Unlock,
  Save,
  AlertCircle,
  Copy,
  Trash2,
  Settings,
  Sliders,
  CheckSquare,
  Square,
  Sparkles,
} from 'lucide-react';
import { Role, ModuleKey, ModulePermission } from '../types/role';
import { mockRoles, moduleLabels } from '../data/mockRoles';

export const RolesPermissionsPage: React.FC = () => {
  const [roles, setRoles] = useState<Role[]>(mockRoles);
  const [selectedRoleId, setSelectedRoleId] = useState<string>('role-2'); // default to Vendeur / Caissier for rich interactive matrix
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState<boolean>(false);

  // New Role Modal
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [newRoleName, setNewRoleName] = useState<string>('');
  const [newRoleDesc, setNewRoleDesc] = useState<string>('');

  const currentRole = roles.find((r) => r.id === selectedRoleId) || roles[0];

  const handleTogglePermission = (moduleKey: ModuleKey, permKey: keyof ModulePermission) => {
    if (currentRole.isSystemRole) {
      alert('Le rôle Administrateur Système ne peut pas être modifié car il détient tous les privilèges globaux.');
      return;
    }

    setRoles((prevRoles) =>
      prevRoles.map((r) => {
        if (r.id === currentRole.id) {
          const currentModulePerms = r.permissions[moduleKey] || {
            view: false,
            create: false,
            edit: false,
            delete: false,
            export: false,
          };
          const updatedModulePerms = {
            ...currentModulePerms,
            [permKey]: !currentModulePerms[permKey],
          };

          return {
            ...r,
            permissions: {
              ...r.permissions,
              [moduleKey]: updatedModulePerms,
            },
          };
        }
        return r;
      })
    );
    setHasUnsavedChanges(true);
  };

  const handleToggleAllForModule = (moduleKey: ModuleKey, enable: boolean) => {
    if (currentRole.isSystemRole) return;

    setRoles((prevRoles) =>
      prevRoles.map((r) => {
        if (r.id === currentRole.id) {
          return {
            ...r,
            permissions: {
              ...r.permissions,
              [moduleKey]: {
                view: enable,
                create: enable,
                edit: enable,
                delete: enable,
                export: enable,
              },
            },
          };
        }
        return r;
      })
    );
    setHasUnsavedChanges(true);
  };

  const handleSaveChanges = () => {
    setHasUnsavedChanges(false);
    alert(`Les permissions du rôle "${currentRole.name}" ont été sauvegardées et appliquées instantanément.`);
  };

  const handleCreateRole = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoleName) return;

    const emptyPerms: Record<ModuleKey, ModulePermission> = {
      tableau_de_bord: { view: true, create: false, edit: false, delete: false, export: false },
      produits: { view: true, create: false, edit: false, delete: false, export: false },
      stock: { view: false, create: false, edit: false, delete: false, export: false },
      ventes: { view: true, create: true, edit: false, delete: false, export: false },
      clients: { view: true, create: true, edit: false, delete: false, export: false },
      fournisseurs: { view: false, create: false, edit: false, delete: false, export: false },
      achats: { view: false, create: false, edit: false, delete: false, export: false },
      dettes_credits: { view: false, create: false, edit: false, delete: false, export: false },
      finances: { view: false, create: false, edit: false, delete: false, export: false },
      employes: { view: false, create: false, edit: false, delete: false, export: false },
      audit: { view: false, create: false, edit: false, delete: false, export: false },
      utilisateurs: { view: false, create: false, edit: false, delete: false, export: false },
      parametres: { view: false, create: false, edit: false, delete: false, export: false },
    };

    const newRole: Role = {
      id: `role-${Date.now()}`,
      code: newRoleName.toUpperCase().replace(/\s+/g, '_'),
      name: newRoleName,
      description: newRoleDesc || 'Rôle personnalisé sur mesure',
      badgeColor: 'bg-teal-100 text-teal-800 border-teal-200',
      userCount: 0,
      isSystemRole: false,
      permissions: emptyPerms,
    };

    setRoles([...roles, newRole]);
    setSelectedRoleId(newRole.id);
    setIsCreateModalOpen(false);
    setNewRoleName('');
    setNewRoleDesc('');
  };

  const moduleKeysList = Object.keys(moduleLabels) as ModuleKey[];

  return (
    <div className="space-y-6 w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <ShieldCheck className="w-7 h-7 text-indigo-600" />
            Gestion des Rôles & Matrice des Permissions
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Définissez précisément les droits d'accès pour chaque profil d'utilisateur (Consulter, Ajouter, Éditer, Supprimer).
          </p>
        </div>

        <div className="flex items-center gap-3">
          {hasUnsavedChanges && (
            <button
              onClick={handleSaveChanges}
              className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold shadow-xs transition-colors cursor-pointer animate-bounce"
            >
              <Save className="w-4 h-4" />
              Sauvegarder les Droits
            </button>
          )}

          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Nouveau Rôle
          </button>
        </div>
      </div>

      {/* Role Cards List (Tabs) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {roles.map((r) => {
          const isSelected = r.id === selectedRoleId;
          return (
            <div
              key={r.id}
              onClick={() => {
                if (hasUnsavedChanges) {
                  if (confirm('Vous avez des modifications non enregistrées. Voulez-vous continuer ?')) {
                    setHasUnsavedChanges(false);
                    setSelectedRoleId(r.id);
                  }
                } else {
                  setSelectedRoleId(r.id);
                }
              }}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-indigo-900 text-white border-indigo-900 shadow-md ring-2 ring-indigo-500'
                  : 'bg-white hover:bg-slate-50 text-slate-900 border-slate-200 shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                      isSelected ? 'bg-indigo-800 text-indigo-200 border-indigo-700' : r.badgeColor
                    }`}
                  >
                    {r.code}
                  </span>
                  {r.isSystemRole && (
                    <Lock
                      className={`w-3.5 h-3.5 ${isSelected ? 'text-indigo-300' : 'text-slate-400'}`}
                      title="Rôle Système verrouillé"
                    />
                  )}
                </div>

                <h3 className="font-bold text-sm tracking-tight leading-snug">{r.name}</h3>
                <p
                  className={`text-xs mt-1 line-clamp-2 ${
                    isSelected ? 'text-indigo-200' : 'text-slate-500'
                  }`}
                >
                  {r.description}
                </p>
              </div>

              <div
                className={`mt-4 pt-2 border-t flex items-center justify-between text-xs font-semibold ${
                  isSelected ? 'border-indigo-800 text-indigo-300' : 'border-slate-100 text-slate-600'
                }`}
              >
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  {r.userCount} utilisateurs
                </span>
                {isSelected && <span className="text-emerald-400 font-bold">Actif</span>}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Role Permission Matrix Header */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 sm:p-6 bg-slate-50/70 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-bold text-slate-900">{currentRole.name}</h2>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${currentRole.badgeColor}`}>
                {currentRole.code}
              </span>
              {currentRole.isSystemRole && (
                <span className="px-2.5 py-0.5 bg-slate-200 text-slate-800 rounded-full text-xs font-semibold flex items-center gap-1">
                  <Lock className="w-3 h-3" /> Immuable (Système)
                </span>
              )}
            </div>
            <p className="text-xs text-slate-600 mt-1">{currentRole.description}</p>
          </div>

          {!currentRole.isSystemRole && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  moduleKeysList.forEach((key) => handleToggleAllForModule(key, true));
                }}
                className="px-3 py-1.5 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
              >
                Tout cocher
              </button>
              <button
                onClick={() => {
                  moduleKeysList.forEach((key) => handleToggleAllForModule(key, false));
                }}
                className="px-3 py-1.5 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
              >
                Tout décocher
              </button>
            </div>
          )}
        </div>

        {/* Permission Grid Matrix */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-700">
            <thead className="bg-slate-100/80 text-slate-700 font-bold text-xs uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-6">Module & Description</th>
                <th className="py-3.5 px-4 text-center w-28">Consulter (Lecture)</th>
                <th className="py-3.5 px-4 text-center w-28">Créer (Ajout)</th>
                <th className="py-3.5 px-4 text-center w-28">Éditer (Modifier)</th>
                <th className="py-3.5 px-4 text-center w-28">Supprimer</th>
                <th className="py-3.5 px-4 text-center w-28">Exporter</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {moduleKeysList.map((mKey) => {
                const info = moduleLabels[mKey];
                const perm = currentRole.permissions[mKey] || {
                  view: false,
                  create: false,
                  edit: false,
                  delete: false,
                  export: false,
                };

                return (
                  <tr key={mKey} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-6">
                      <p className="font-bold text-slate-900">{info.label}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{info.description}</p>
                    </td>

                    {/* View */}
                    <td className="py-4 px-4 text-center">
                      <input
                        type="checkbox"
                        disabled={currentRole.isSystemRole}
                        checked={perm.view}
                        onChange={() => handleTogglePermission(mKey, 'view')}
                        className="w-5 h-5 accent-indigo-600 rounded cursor-pointer disabled:cursor-not-allowed"
                      />
                    </td>

                    {/* Create */}
                    <td className="py-4 px-4 text-center">
                      <input
                        type="checkbox"
                        disabled={currentRole.isSystemRole}
                        checked={perm.create}
                        onChange={() => handleTogglePermission(mKey, 'create')}
                        className="w-5 h-5 accent-indigo-600 rounded cursor-pointer disabled:cursor-not-allowed"
                      />
                    </td>

                    {/* Edit */}
                    <td className="py-4 px-4 text-center">
                      <input
                        type="checkbox"
                        disabled={currentRole.isSystemRole}
                        checked={perm.edit}
                        onChange={() => handleTogglePermission(mKey, 'edit')}
                        className="w-5 h-5 accent-indigo-600 rounded cursor-pointer disabled:cursor-not-allowed"
                      />
                    </td>

                    {/* Delete */}
                    <td className="py-4 px-4 text-center">
                      <input
                        type="checkbox"
                        disabled={currentRole.isSystemRole}
                        checked={perm.delete}
                        onChange={() => handleTogglePermission(mKey, 'delete')}
                        className="w-5 h-5 accent-rose-600 rounded cursor-pointer disabled:cursor-not-allowed"
                      />
                    </td>

                    {/* Export */}
                    <td className="py-4 px-4 text-center">
                      <input
                        type="checkbox"
                        disabled={currentRole.isSystemRole}
                        checked={perm.export ?? false}
                        onChange={() => handleTogglePermission(mKey, 'export')}
                        className="w-5 h-5 accent-emerald-600 rounded cursor-pointer disabled:cursor-not-allowed"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Footer save prompt */}
        {hasUnsavedChanges && (
          <div className="p-4 bg-amber-50 border-t border-amber-200 flex items-center justify-between">
            <span className="text-xs font-semibold text-amber-900 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600" />
              Des modifications de droits d'accès sont en attente de confirmation.
            </span>
            <button
              onClick={handleSaveChanges}
              className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer"
            >
              Enregistrer Maintenant
            </button>
          </div>
        )}
      </div>

      {/* Modal Create New Role */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4 border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-indigo-600" />
                Créer un Rôle Sur Mesure
              </h2>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateRole} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nom du Rôle *</label>
                <input
                  type="text"
                  required
                  placeholder="ex: Chef d'Atelier / Magasinier Senior"
                  value={newRoleName}
                  onChange={(e) => setNewRoleName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={3}
                  placeholder="Expliquez la responsabilité ou le périmètre de ce rôle..."
                  value={newRoleDesc}
                  onChange={(e) => setNewRoleDesc(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs cursor-pointer"
                >
                  Créer le Rôle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
