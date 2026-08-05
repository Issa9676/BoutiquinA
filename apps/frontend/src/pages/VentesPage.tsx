import React, { useState } from 'react';
import { mockRecentSales } from '../data/mockRecentSales';
import { mockProducts } from '../data/mockProducts';
import { Sale, PaymentMode } from '../types/sale';
import { formatCurrency } from '../lib/formatCurrency';
import { SearchInput } from '../components/ui/SearchInput';
import { FilterDropdown } from '../components/ui/FilterDropdown';
import { DataTable, Column } from '../components/ui/DataTable';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Modal } from '../components/ui/Modal';
import { FormField } from '../components/ui/FormField';
import { Plus, ShoppingCart, Printer, CheckCircle } from 'lucide-react';

export const VentesPage: React.FC = () => {
  const [sales, setSales] = useState<Sale[]>(mockRecentSales);
  const [search, setSearch] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);

  // New Sale Form State
  const [clientName, setClientName] = useState('');
  const [selectedProdId, setSelectedProdId] = useState(mockProducts[0].id);
  const [quantity, setQuantity] = useState('1');
  const [paymentMode, setPaymentMode] = useState<PaymentMode>('Espèces');

  const selectedProductObj = mockProducts.find((p) => p.id === selectedProdId) || mockProducts[0];
  const calculatedTotal = (selectedProductObj.unitPrice || 0) * (parseInt(quantity, 10) || 1);

  const filteredSales = sales.filter((s) => {
    const matchesSearch =
      s.reference.toLowerCase().includes(search.toLowerCase()) ||
      s.clientName.toLowerCase().includes(search.toLowerCase());
    const matchesPayment = paymentFilter === 'all' || s.paymentMode === paymentFilter;
    return matchesSearch && matchesPayment;
  });

  const handleCreateSale = (e: React.FormEvent) => {
    e.preventDefault();
    const qtyNum = parseInt(quantity, 10) || 1;
    const newSale: Sale = {
      id: `sale-${Date.now()}`,
      reference: `VTE-2025-0${Math.floor(Math.random() * 90 + 90)}`,
      clientId: 'cli-new',
      clientName: clientName || 'Client au comptoir',
      items: [
        {
          productId: selectedProductObj.id,
          productName: selectedProductObj.name,
          quantity: qtyNum,
          unitPrice: selectedProductObj.unitPrice,
          totalPrice: calculatedTotal,
        },
      ],
      itemsSummary: `${qtyNum}x ${selectedProductObj.name}`,
      totalAmount: calculatedTotal,
      paidAmount: paymentMode === 'Crédit' ? 0 : calculatedTotal,
      paymentMode,
      status: paymentMode === 'Crédit' ? 'En attente' : 'Payé',
      date: new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }),
      time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
    };

    setSales([newSale, ...sales]);
    setIsModalOpen(false);
    setClientName('');
    setQuantity('1');
  };

  const columns: Column<Sale>[] = [
    {
      header: 'Référence',
      accessorKey: 'reference',
      sortable: true,
      cell: (row) => <span className="font-bold text-blue-600 text-xs">{row.reference}</span>,
    },
    {
      header: 'Client',
      accessorKey: 'clientName',
      sortable: true,
      cell: (row) => <span className="font-semibold text-slate-800">{row.clientName}</span>,
    },
    {
      header: 'Articles vendus',
      accessorKey: 'itemsSummary',
      cell: (row) => <span className="text-slate-600 max-w-[200px] truncate block">{row.itemsSummary}</span>,
    },
    {
      header: 'Total',
      accessorKey: 'totalAmount',
      sortable: true,
      cell: (row) => <span className="font-extrabold text-slate-900">{formatCurrency(row.totalAmount)}</span>,
    },
    {
      header: 'Paiement',
      accessorKey: 'paymentMode',
      cell: (row) => <StatusBadge status={row.paymentMode} />,
    },
    {
      header: 'Statut',
      accessorKey: 'status',
      cell: (row) => <StatusBadge status={row.status} />,
    },
    {
      header: 'Date & Heure',
      accessorKey: 'date',
      sortable: true,
      cell: (row) => (
        <span className="text-slate-500 text-xs whitespace-nowrap">
          {row.date} <span className="text-[10px] text-slate-400">{row.time}</span>
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-xs border border-slate-100">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Historique des Ventes</h2>
          <p className="text-xs text-slate-500">Registre et gestion de la caisse enregistreuse</p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Nouvelle vente</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-xs">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Rechercher par référence ou nom client..."
          className="w-full sm:max-w-xs"
        />

        <FilterDropdown
          label="Mode de paiement"
          value={paymentFilter}
          onChange={setPaymentFilter}
          options={[
            { label: 'Tous les modes', value: 'all' },
            { label: 'Espèces', value: 'Espèces' },
            { label: 'Crédit', value: 'Crédit' },
            { label: 'Mobile Money', value: 'Mobile Money' },
          ]}
        />
      </div>

      {/* Sales Data Table */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-100 p-4">
        <DataTable
          columns={columns}
          data={filteredSales}
          keyExtractor={(item) => item.id}
          onRowClick={(row) => setSelectedSale(row)}
          itemsPerPage={8}
        />
      </div>

      {/* New Sale Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Enregistrer une Nouvelle Vente"
        subtitle="Sélectionnez le client, le produit et le mode de règlement"
      >
        <form onSubmit={handleCreateSale} className="space-y-4">
          <FormField label="Nom du client" required>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="Ex: Mamadou Diallo (ou laisser vide pour client comptoir)"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </FormField>

          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <FormField label="Produit" required>
                <select
                  value={selectedProdId}
                  onChange={(e) => setSelectedProdId(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                >
                  {mockProducts.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({formatCurrency(p.unitPrice)})
                    </option>
                  ))}
                </select>
              </FormField>
            </div>

            <FormField label="Quantité" required>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                required
              />
            </FormField>
          </div>

          <FormField label="Mode de paiement" required>
            <select
              value={paymentMode}
              onChange={(e) => setPaymentMode(e.target.value as PaymentMode)}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
            >
              <option value="Espèces">Espèces (Comptant)</option>
              <option value="Mobile Money">Mobile Money (Wave / Orange Money)</option>
              <option value="Crédit">Crédit (Paiement différé)</option>
            </select>
          </FormField>

          <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700">Montant Total à payer:</span>
            <span className="text-base font-extrabold text-blue-600">{formatCurrency(calculatedTotal)}</span>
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
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm"
            >
              Enregistrer la vente
            </button>
          </div>
        </form>
      </Modal>

      {/* Sale Detail Receipt Modal */}
      {selectedSale && (
        <Modal
          isOpen={!!selectedSale}
          onClose={() => setSelectedSale(null)}
          title={`Facture ${selectedSale.reference}`}
          subtitle={`Emise le ${selectedSale.date} à ${selectedSale.time}`}
        >
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <p className="text-slate-400 font-medium">Client:</p>
                <p className="font-bold text-slate-800 text-sm">{selectedSale.clientName}</p>
                {selectedSale.clientPhone && <p className="text-slate-500">{selectedSale.clientPhone}</p>}
              </div>
              <StatusBadge status={selectedSale.paymentMode} />
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-slate-700">Articles facturés :</h4>
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-2">
                {selectedSale.items.map((item, i) => (
                  <div key={i} className="flex justify-between items-center text-xs">
                    <div>
                      <span className="font-bold text-slate-800">{item.quantity}x</span> {item.productName}
                    </div>
                    <span className="font-bold text-slate-900">{formatCurrency(item.totalPrice)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-between items-center p-3 bg-blue-50 text-blue-900 rounded-xl font-bold">
              <span>Montant Total Facturé:</span>
              <span className="text-base">{formatCurrency(selectedSale.totalAmount)}</span>
            </div>

            <div className="flex justify-end gap-2 pt-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Imprimer Reçu</span>
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
