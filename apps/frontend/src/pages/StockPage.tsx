import React, { useState } from 'react';
import { mockProducts, mockStockMovements } from '../data/mockProducts';
import { StockMovement, Product } from '../types/product';
import { DataTable, Column } from '../components/ui/DataTable';
import { FilterDropdown } from '../components/ui/FilterDropdown';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Modal } from '../components/ui/Modal';
import { FormField } from '../components/ui/FormField';
import { Layers, ArrowDownLeft, ArrowUpRight, SlidersHorizontal } from 'lucide-react';

export const StockPage: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState('all');
  const [movements, setMovements] = useState<StockMovement[]>(mockStockMovements);
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [isAdjustModalOpen, setIsAdjustModalOpen] = useState(false);

  // Form states
  const [selectedProdId, setSelectedProdId] = useState('');
  const [movementType, setMovementType] = useState<'entry' | 'exit'>('entry');
  const [adjustQty, setAdjustQty] = useState('1');
  const [reason, setReason] = useState<'Ajustement' | 'Achat' | 'Vente' | 'Perte'>('Ajustement');

  const filteredProducts = products.filter((p) => {
    if (statusFilter === 'low_stock') return p.status === 'low_stock';
    if (statusFilter === 'out_of_stock') return p.status === 'out_of_stock';
    return true;
  });

  const handleAdjustSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prod = products.find((p) => p.id === selectedProdId);
    if (!prod) return;

    const qtyNumber = parseInt(adjustQty, 10) || 0;
    const newQty = movementType === 'entry' ? prod.stockQuantity + qtyNumber : Math.max(0, prod.stockQuantity - qtyNumber);

    // Update product quantity
    setProducts(
      products.map((p) =>
        p.id === selectedProdId
          ? {
              ...p,
              stockQuantity: newQty,
              status: newQty === 0 ? 'out_of_stock' : newQty <= p.minStockThreshold ? 'low_stock' : 'in_stock',
            }
          : p
      )
    );

    // Add new movement log
    const newMovement: StockMovement = {
      id: `mov-${Date.now()}`,
      productId: prod.id,
      productName: prod.name,
      date: new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      type: movementType,
      quantity: qtyNumber,
      reason: reason,
      author: 'Utilisateur (VD)',
    };

    setMovements([newMovement, ...movements]);
    setIsAdjustModalOpen(false);
  };

  const productColumns: Column<Product>[] = [
    {
      header: 'Produit',
      accessorKey: 'name',
      sortable: true,
      cell: (row) => (
        <div>
          <p className="font-bold text-slate-800 text-xs">{row.name}</p>
          <p className="text-[10px] text-slate-400">Ref: {row.reference}</p>
        </div>
      ),
    },
    {
      header: 'Niveau de Stock',
      cell: (row) => {
        const percentage = Math.min(100, Math.round((row.stockQuantity / (row.minStockThreshold * 3)) * 100));
        return (
          <div className="w-36 space-y-1">
            <div className="flex justify-between text-[11px]">
              <span className="font-bold text-slate-800">{row.stockQuantity} unités</span>
              <span className="text-slate-400">Min: {row.minStockThreshold}</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full transition-all ${
                  row.stockQuantity === 0
                    ? 'bg-rose-500'
                    : row.stockQuantity <= row.minStockThreshold
                    ? 'bg-amber-500'
                    : 'bg-emerald-500'
                }`}
                style={{ width: `${Math.max(5, percentage)}%` }}
              />
            </div>
          </div>
        );
      },
    },
    {
      header: 'Seuil d\'Alerte',
      accessorKey: 'minStockThreshold',
      cell: (row) => <span className="font-medium text-slate-600">{row.minStockThreshold} unités</span>,
    },
    {
      header: 'Statut',
      accessorKey: 'status',
      cell: (row) => <StatusBadge status={row.status} />,
    },
  ];

  const movementColumns: Column<StockMovement>[] = [
    {
      header: 'Date & Heure',
      accessorKey: 'date',
      sortable: true,
      cell: (row) => <span className="text-slate-600 text-xs">{row.date}</span>,
    },
    {
      header: 'Produit',
      accessorKey: 'productName',
      sortable: true,
      cell: (row) => <span className="font-bold text-slate-800 text-xs">{row.productName}</span>,
    },
    {
      header: 'Mouvement',
      accessorKey: 'type',
      cell: (row) => (
        <span
          className={`inline-flex items-center gap-1 font-bold text-xs ${
            row.type === 'entry' ? 'text-emerald-600' : 'text-rose-600'
          }`}
        >
          {row.type === 'entry' ? (
            <>
              <ArrowDownLeft className="w-3.5 h-3.5" /> Entrée (+{row.quantity})
            </>
          ) : (
            <>
              <ArrowUpRight className="w-3.5 h-3.5" /> Sortie (-{row.quantity})
            </>
          )}
        </span>
      ),
    },
    {
      header: 'Motif',
      accessorKey: 'reason',
      cell: (row) => (
        <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-700">
          {row.reason}
        </span>
      ),
    },
    {
      header: 'Auteur',
      accessorKey: 'author',
      cell: (row) => <span className="text-slate-500 text-xs">{row.author}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-xs border border-slate-100">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Gestion & Suivi du Stock</h2>
          <p className="text-xs text-slate-500">Supervision des niveaux et mouvements d'inventaire</p>
        </div>

        <button
          type="button"
          onClick={() => setIsAdjustModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-all"
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>Ajuster le stock</span>
        </button>
      </div>

      {/* Stock Levels Section */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-100 p-4 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-600" />
            <span>Niveaux de stock par article</span>
          </h3>

          <FilterDropdown
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { label: 'Tous les produits', value: 'all' },
              { label: 'Stock faible', value: 'low_stock' },
              { label: 'Rupture de stock', value: 'out_of_stock' },
            ]}
          />
        </div>

        <DataTable
          columns={productColumns}
          data={filteredProducts}
          keyExtractor={(item) => item.id}
          itemsPerPage={5}
        />
      </div>

      {/* Stock Movement History Section */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-100 p-4 space-y-4">
        <h3 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-3">
          Historique des mouvements de stock
        </h3>
        <DataTable
          columns={movementColumns}
          data={movements}
          keyExtractor={(item) => item.id}
          itemsPerPage={5}
        />
      </div>

      {/* Adjust Stock Modal */}
      <Modal
        isOpen={isAdjustModalOpen}
        onClose={() => setIsAdjustModalOpen(false)}
        title="Ajuster le stock d'un produit"
        subtitle="Enregistrer une entrée ou une sortie manuelle d'inventaire"
      >
        <form onSubmit={handleAdjustSubmit} className="space-y-4">
          <FormField label="Produit concerné" required>
            <select
              value={selectedProdId}
              onChange={(e) => setSelectedProdId(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              required
            >
              <option value="">Sélectionner un produit...</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} (Stock actuel: {p.stockQuantity})
                </option>
              ))}
            </select>
          </FormField>

          <div className="grid grid-cols-2 gap-3">
            <FormField label="Type de mouvement" required>
              <select
                value={movementType}
                onChange={(e) => setMovementType(e.target.value as 'entry' | 'exit')}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              >
                <option value="entry">Entrée (+ Stock)</option>
                <option value="exit">Sortie (- Stock)</option>
              </select>
            </FormField>

            <FormField label="Quantité" required>
              <input
                type="number"
                min="1"
                value={adjustQty}
                onChange={(e) => setAdjustQty(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                required
              />
            </FormField>
          </div>

          <FormField label="Motif" required>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value as any)}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
            >
              <option value="Ajustement">Ajustement inventaire</option>
              <option value="Achat">Achat / Réception</option>
              <option value="Vente">Vente direct</option>
              <option value="Perte">Perte / Pièce endommagée</option>
            </select>
          </FormField>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsAdjustModalOpen(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-lg shadow-sm"
            >
              Valider l'ajustement
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
