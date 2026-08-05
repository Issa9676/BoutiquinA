import React from 'react';
import { Card, CardHeader } from '../ui/Card';
import { ActivityItem } from '../../types/activity';
import { formatCurrency } from '../../lib/formatCurrency';
import {
  ShoppingCart,
  DollarSign,
  AlertTriangle,
  UserPlus,
  Truck,
  Clock,
} from 'lucide-react';

interface RecentActivityFeedProps {
  activities: ActivityItem[];
}

const activityIconMap: Record<string, any> = {
  sale: ShoppingCart,
  payment: DollarSign,
  stock: AlertTriangle,
  client: UserPlus,
  supplier: Truck,
};

const badgeColorMap: Record<string, string> = {
  blue: 'bg-blue-100 text-blue-700',
  green: 'bg-emerald-100 text-emerald-700',
  orange: 'bg-amber-100 text-amber-700',
  red: 'bg-rose-100 text-rose-700',
  purple: 'bg-purple-100 text-purple-700',
};

export const RecentActivityFeed: React.FC<RecentActivityFeedProps> = ({ activities }) => {
  return (
    <Card className="h-full flex flex-col justify-between">
      <CardHeader title="Activité récente" subtitle="Journal des événements récents" />

      <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100 flex-1">
        {activities.map((item) => {
          const IconComp = activityIconMap[item.type] || Clock;
          const badgeClass = badgeColorMap[item.badgeColor || 'blue'];
          return (
            <div key={item.id} className="relative flex items-start justify-between gap-3 text-xs">
              {/* Timeline marker */}
              <div
                className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center ring-4 ring-white shadow-2xs ${badgeClass}`}
              >
                <IconComp className="w-3 h-3" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-bold text-slate-800 leading-tight">{item.title}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">{item.description}</p>
                {item.amount && (
                  <span className="inline-block mt-1 font-extrabold text-slate-900 bg-slate-50 px-2 py-0.5 rounded border border-slate-100 text-[10px]">
                    {formatCurrency(item.amount)}
                  </span>
                )}
              </div>

              <span className="text-[10px] text-slate-400 font-medium whitespace-nowrap shrink-0">
                {item.time}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
};
