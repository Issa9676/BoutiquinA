import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardHeader } from '../ui/Card';
import { Product } from '../../types/product';
import { StatusBadge } from '../ui/StatusBadge';
import { Package, AlertOctagon } from 'lucide-react';

interface LowStockPanelProps {
  products: Product[];
}

export const LowStockPanel: React.FC<LowStockPanelProps> = ({ products }) => {
  return (
    <Card className="h-full flex flex-col justify-between">
      <CardHeader
        title="Stock faible"
        subtitle="Articles nécessitant un réapprovisionnement"
        action={
          <Link
            to="/stock"
            className="text-xs font-bold text-blue-600 hover:text-blue-800 hover:underline transition-all"
          >
            Voir tout
          </Link>
        }
      />

      <div className="divide-y divide-slate-100 flex-1 flex flex-col justify-around">
        {products.map((item) => (
          <div key={item.id} className="py-2.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0 shadow-2xs"
                style={{ backgroundColor: item.color || '#F97316' }}
              >
                <Package className="w-4 h-4" />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-800 truncate">{item.name}</p>
                <p className="text-[10px] text-slate-400 font-medium">Ref: {item.reference}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="text-right">
                <span className="text-xs font-extrabold text-slate-900 block">
                  {item.stockQuantity} <span className="text-[10px] text-slate-400 font-normal">restant(s)</span>
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Min: {item.minStockThreshold}</span>
              </div>
              <StatusBadge status={item.status} />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
