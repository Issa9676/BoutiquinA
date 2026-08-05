import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardHeader } from '../ui/Card';
import { AlertItem } from '../../types/alert';
import { AlertTriangle, AlertCircle, Info, ChevronRight } from 'lucide-react';

interface AlertsPanelProps {
  alerts: AlertItem[];
}

const severityConfig = {
  critical: {
    bg: 'bg-rose-50 border-rose-100 text-rose-700',
    icon: AlertTriangle,
    dot: 'bg-rose-500',
  },
  warning: {
    bg: 'bg-amber-50 border-amber-100 text-amber-700',
    icon: AlertCircle,
    dot: 'bg-amber-500',
  },
  info: {
    bg: 'bg-blue-50 border-blue-100 text-blue-700',
    icon: Info,
    dot: 'bg-blue-500',
  },
};

export const AlertsPanel: React.FC<AlertsPanelProps> = ({ alerts }) => {
  return (
    <Card className="h-full flex flex-col justify-between">
      <CardHeader
        title="Alertes"
        subtitle="Notifications importantes & urgences"
        action={
          <Link
            to="/stock?filter=out_of_stock"
            className="text-xs font-bold text-blue-600 hover:text-blue-800 hover:underline transition-all"
          >
            Voir tout
          </Link>
        }
      />

      <div className="space-y-2.5 flex-1">
        {alerts.map((item) => {
          const config = severityConfig[item.severity] || severityConfig.info;
          const IconComp = config.icon;
          return (
            <Link
              key={item.id}
              to={item.link || '#'}
              className={`block p-3 rounded-xl border ${config.bg} transition-all hover:scale-[1.01] hover:shadow-xs group`}
            >
              <div className="flex items-start gap-2.5">
                <IconComp className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold truncate">{item.title}</p>
                    <span className="text-[10px] opacity-75 whitespace-nowrap">{item.date}</span>
                  </div>
                  <p className="text-[11px] opacity-90 mt-0.5 leading-snug">{item.description}</p>
                </div>
                <ChevronRight className="w-4 h-4 opacity-40 group-hover:opacity-100 transition-opacity shrink-0" />
              </div>
            </Link>
          );
        })}
      </div>
    </Card>
  );
};
