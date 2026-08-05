import React, { useState } from 'react';
import { mockProducts } from '../data/mockProducts';
import { Product } from '../types/product';
import { formatCurrency } from '../lib/formatCurrency';
import { SearchInput } from '../components/ui/SearchInput';
import { FilterDropdown } from '../components/ui/FilterDropdown';
import { DataTable, Column } from '../components/ui/DataTable';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Modal } from '../components/ui/Modal';
import { FormField } from '../components/ui/FormField';
import { IconButton } from '../components/ui/IconButton';
import { Plus, Edit3, Trash2, Eye, Package } from 'lucide-react';

export const ProduitsPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Seaux & Récipients');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [description, setDescription] = useState('');

  const categories = Array.from(new Set(mockProducts.map((p) => p.category)));

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.reference.toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === 'all' || p.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const newProd: Product = {
      id: `prod-${Date.now()}`,
      reference: `REF-NEW${Math.floor(Math.random() * 90 + 10)}`,
      name,
      category,
      unitPrice: parseFloat(price) || 0,
      stockQuantity: parseInt(quantity, 10) || 0,
      minStockThreshold: 10,
      status: parseInt(quantity, 10) > 10 ? 'in_stock' : parseInt(quantity, 10) > 0 ? 'low_stock' : 'out_of_stock',
      description,
    };
    setProducts([newProd, ...products]);
    setIsModalOpen(false);
    // Reset
    setName('');
    setPrice('');
    setQuantity('');
    setDescription('');
  };

  const handleDelete = (id: string) => {
    if (confirm('Voulez-vous vraiment supprimer ce produit ?')) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  const columns: Column<Product>[] = [
    {
      header: 'Article',
      accessorKey: 'name',
      sortable: true,
      cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100 font-bold">
            <Package className="w-4 h-4" />
          </div>
          <div>
            <p className="font-bold text-slate-800 text-xs">{row.name}</p>
            <p className="text-[10px] text-slate-400 font-medium">{row.reference}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Catégorie',
      accessorKey: 'category',
      sortable: true,
      cell: (row) => <span className="text-xs font-semibold text-slate-600">{row.category}</span>,
    },
    {
      header: 'Prix Unitaire',
      accessorKey: 'unitPrice',
      sortable: true,
      cell: (row) => <span className="font-extrabold text-slate-900">{formatCurrency(row.unitPrice)}</span>,
    },
    {
      header: 'Stock',
      accessorKey: 'stockQuantity',
      sortable: true,
      cell: (row) => (
        <span className="font-bold text-slate-800">
          {row.stockQuantity} <span className="text-[10px] font-normal text-slate-500">unités</span>
        </span>
      ),
    },
    {
      header: 'Statut',
      accessorKey: 'status',
      cell: (row) => <StatusBadge status={row.status} />,
    },
    {
      header: 'Actions',
      cell: (row) => (
        <div className="flex items-center gap-1">
          <IconButton
            icon={<Eye className="w-3.5 h-3.5" />}
            onClick={() => setSelectedProduct(row)}
            title="Détails"
          />
          <IconButton
            icon={<Edit3 className="w-3.5 h-3.5" />}
            onClick={() => alert(`Édition de ${row.name}`)}
            title="Modifier"
          />
          <IconButton
            icon={<Trash2 className="w-3.5 h-3.5 text-rose-500" />}
            onClick={() => handleDelete(row.id)}
            title="Supprimer"
          />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-xs border border-slate-100">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Catalogue des Produits</h2>
          <p className="text-xs text-slate-500">Gestion complète de vos articles et pièces de rechange</p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Ajouter un produit</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-xs">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Rechercher par nom ou référence..."
          className="w-full sm:max-w-xs"
        />

        <FilterDropdown
          label="Catégorie"
          value={categoryFilter}
          onChange={setCategoryFilter}
          options={[
            { label: 'Toutes les catégories', value: 'all' },
            ...categories.map((c) => ({ label: c, value: c })),
          ]}
        />
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-100 p-4">
        <DataTable
          columns={columns}
          data={filteredProducts}
          keyExtractor={(item) => item.id}
          emptyTitle="Aucun produit trouvé"
          emptyDescription="Essayez de modifier votre recherche ou ajoutez un nouveau produit."
          itemsPerPage={8}
        />
      </div>

      {/* Add Product Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Ajouter un nouveau produit"
        subtitle="Remplissez les informations de l'article"
      >
        <form onSubmit={handleAddProduct} className="space-y-4">
          <FormField label="Nom du produit" required>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Seau plastique 30L"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
          </FormField>

          <div className="grid grid-cols-2 gap-3">
            <FormField label="Catégorie" required>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              >
                <option value="Seaux & Récipients">Seaux & Récipients</option>
                <option value="Moteurs & Pièces">Moteurs & Pièces</option>
                <option value="Accessoires & Joints">Accessoires & Joints</option>
                <option value="Filtres">Filtres</option>
                <option value="Lubrifiants">Lubrifiants</option>
              </select>
            </FormField>

            <FormField label="Prix unitaire (FCFA)" required>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="3500"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                required
              />
            </FormField>
          </div>

          <FormField label="Quantité initiale en stock" required>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="50"
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
          </FormField>

          <FormField label="Description">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Informations complémentaires, dimensions, compatibilité..."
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
              Créer le produit
            </button>
          </div>
        </form>
      </Modal>

      {/* Product Details Modal */}
      {selectedProduct && (
        <Modal
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          title={selectedProduct.name}
          subtitle={`Référence: ${selectedProduct.reference}`}
        >
          <div className="space-y-4 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl space-y-2 border border-slate-100">
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Catégorie:</span>
                <span className="font-bold text-slate-800">{selectedProduct.category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Prix Unitaire:</span>
                <span className="font-extrabold text-blue-600">{formatCurrency(selectedProduct.unitPrice)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Quantité en stock:</span>
                <span className="font-bold text-slate-800">{selectedProduct.stockQuantity} unités</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Statut:</span>
                <StatusBadge status={selectedProduct.status} />
              </div>
            </div>

            {selectedProduct.description && (
              <div>
                <h4 className="font-bold text-slate-700 mb-1">Description:</h4>
                <p className="text-slate-600 bg-slate-50/50 p-2.5 rounded-lg border border-slate-100">
                  {selectedProduct.description}
                </p>
              </div>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
};
