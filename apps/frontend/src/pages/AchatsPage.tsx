import React, { useState } from 'react';
import { mockPurchases, mockSuppliers } from '../data/mockClients';
import { mockProducts } from '../data/mockProducts';
import { Purchase } from '../types/purchase';
import { formatCurrency } from '../lib/formatCurrency';
import { FilterDropdown } from '../components/ui/FilterDropdown';
import { DataTable, Column } from '../components/ui/DataTable';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Modal } from '../components/ui/Modal';
import { FormField } from '../components/ui/FormField';
import { Plus, ShoppingBag } from 'lucide-react';

export const AchatsPage: React.FC = () => {
  const [purchases, setPurchases] = useState<Purchase[]>(mockPurchases);
  const [statusFilter, setStatusFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [supplierId, setSupplierId] = useState(mockSuppliers[0].id);
  const [productId, setProductId] = useState(mockProducts[0].id);
  const [qty, setQty] = useState('10');
  const [unitCost, setUnitCost] = useState('2000');

  const selectedSupplierObj = mockSuppliers.find((s) => s.id === supplierId) || mockSuppliers[0];
  const selectedProdObj = mockProducts.find((p) => p.id === productId) || mockProducts[0];
  const calculatedTotal = (parseFloat(unitCost) || 0) * (parseInt(qty, 10) || 1);

  const filteredPurchases = purchases.filter((p) => {
    if (statusFilter === 'all') return true;
    return p.status === statusFilter;
  });

  const handleCreatePurchase = (e: React.FormEvent) => {
    e.preventDefault();
    const qtyNum = parseInt(qty, 10) || 1;
    const newPurchase: Purchase = {
      id: `ach-${Date.now()}`,
      reference: `ACH-2025-0${Math.floor(Math.random() * 90 + 10)}`,
      supplierId: selectedSupplierObj.id,
      supplierName: selectedSupplierObj.name,
      items: [
        {
          productId: selectedProdObj.id,
          productName: selectedProdObj.name,
          quantity: qtyNum,
          unitCost: parseFloat(unitCost) || 0,
        },
      ],
      itemsSummary: `${qtyNum}x ${selectedProdObj.name}`,
      totalAmount: calculatedTotal,
      status: 'En attente',
      date: new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }),
    };

    setPurchases([newPurchase, ...purchases]);
    setIsModalOpen(false);
  };

  const columns: Column<Purchase>[] = [
    {
      header: 'Référence',
      accessorKey: 'reference',
      sortable: true,
      cell: (row) => <span className="font-bold text-amber-600 text-xs">{row.reference}</span>,
    },
    {
      header: 'Fournisseur',
      accessorKey: 'supplierName',
      sortable: true,
      cell: (row) => <span className="font-bold text-slate-800">{row.supplierName}</span>,
    },
    {
      header: 'Commandes d\'articles',
      accessorKey: 'itemsSummary',
      cell: (row) => <span className="text-slate-600 max-w-[200px] truncate block">{row.itemsSummary}</span>,
    },
    {
      header: 'Montant Total',
      accessorKey: 'totalAmount',
      sortable: true,
      cell: (row) => <span className="font-extrabold text-slate-900">{formatCurrency(row.totalAmount)}</span>,
    },
    {
      header: 'Statut',
      accessorKey: 'status',
      cell: (row) => <StatusBadge status={row.status} />,
    },
    {
      header: 'Date commande',
      accessorKey: 'date',
      sortable: true,
      cell: (row) => <span className="text-slate-500 text-xs">{row.date}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-xs border border-slate-100">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Achats & Approvisionnements</h2>
          <p className="text-xs text-slate-500">Commandes de réapprovisionnement auprès des fournisseurs</p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Nouvel Achat / Approvis.</span>
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs flex justify-end">
        <FilterDropdown
          label="Statut"
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { label: 'Tous les statuts', value: 'all' },
            { label: 'Livré', value: 'Livré' },
            { label: 'En attente', value: 'En attente' },
          ]}
        />
      </div>

      <div className="bg-white rounded-xl shadow-xs border border-slate-100 p-4">
        <DataTable
          columns={columns}
          data={filteredPurchases}
          keyExtractor={(item) => item.id}
          itemsPerPage={8}
        />
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Nouvel Achat / Commande"
        subtitle="Renseignez le bon de commande fournisseur"
      >
        <form onSubmit={handleCreatePurchase} className="space-y-4">
          <FormField label="Fournisseur" required>
            <select
              value={supplierId}
              onChange={(e) => setSupplierId(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-amber-500"
            >
              {mockSuppliers.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Produit à commander" required>
            <select
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-amber-500"
            >
              {mockProducts.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </FormField>

          <div className="grid grid-cols-2 gap-3">
            <FormField label="Quantité" required>
              <input
                type="number"
                min="1"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-amber-500"
                required
              />
            </FormField>

            <FormField label="Prix d'achat unitaire (FCFA)" required>
              <input
                type="number"
                value={unitCost}
                onChange={(e) => setUnitCost(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-amber-500"
                required
              />
            </FormField>
          </div>

          <div className="p-3 bg-amber-50 text-amber-900 rounded-xl flex items-center justify-between font-bold text-xs border border-amber-100">
            <span>Total du Bon de commande:</span>
            <span className="text-base">{formatCurrency(calculatedTotal)}</span>
          </div>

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
              Valider la commande
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
