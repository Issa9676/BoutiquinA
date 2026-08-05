import React from 'react';
import { KpiItem } from '../../types/kpi';
import { KpiCard } from './KpiCard';

interface KpiCardsGridProps {
  kpis: KpiItem[];
}

export const KpiCardsGrid: React.FC<KpiCardsGridProps> = ({ kpis }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
      {kpis.map((kpi) => (
        <KpiCard key={kpi.id} {...kpi} />
      ))}
    </div>
  );
};
