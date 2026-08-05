import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardHeader } from '../ui/Card';
import { Product } from '../../types/product';
import { formatCurrency } from '../../lib/formatCurrency';
import { Package } from 'lucide-react';

interface TopProductsListProps {
  products: (Product & { rank: number; color?: string })[];
}

export const TopProductsList: React.FC<TopProductsListProps> = ({ products }) => {
  return (
    <Card className="h-full flex flex-col justify-between">
      <CardHeader
        title="Produits les plus vendus"
        subtitle="Top articles en termes de volume"
        action={
          <Link
            to="/produits"
            className="text-xs font-bold text-blue-600 hover:text-blue-800 hover:underline transition-all"
          >
            Voir tout
          </Link>
        }
      />

      <div className="divide-y divide-slate-100 flex-1 flex flex-col justify-around">
        {products.map((item) => (
          <div key={item.id} className="py-2.5 flex items-center justify-between gap-3 group">
            <div className="flex items-center gap-3 min-w-0">
              {/* Rank badge */}
              <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-bold flex items-center justify-center shrink-0">
                {item.rank}
              </span>

              {/* Color icon container */}
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0 shadow-2xs"
                style={{ backgroundColor: item.color || '#2563EB' }}
              >
                <Package className="w-4 h-4" />
              </div>

              {/* Product name & category */}
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-800 truncate group-hover:text-blue-600 transition-colors">
                  {item.name}
                </p>
                <p className="text-[10px] text-slate-400 font-medium truncate">{item.category}</p>
              </div>
            </div>

            {/* Units sold & price */}
            <div className="text-right shrink-0">
              <p className="text-xs font-extrabold text-slate-900">
                {item.soldUnits} <span className="text-[10px] font-normal text-slate-500">unités</span>
              </p>
              <p className="text-[11px] font-semibold text-slate-500">{formatCurrency(item.unitPrice)}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
