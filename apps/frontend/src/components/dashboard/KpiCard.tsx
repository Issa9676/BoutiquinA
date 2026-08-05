import React from 'react';
import { Link } from 'react-router-dom';
import { KpiItem, KpiColor } from '../../types/kpi';
import { formatCurrency } from '../../lib/formatCurrency';
import {
  ShoppingCart,
  Briefcase,
  Box,
  AlertTriangle,
  Users,
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowRight,
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ShoppingCart,
  Briefcase,
  Box,
  AlertTriangle,
  Users,
  Wallet,
};

const colorStyles: Record<
  KpiColor,
  { bg: string; text: string; linkText: string; border: string }
> = {
  blue: {
    bg: 'bg-blue-50',
    text: 'text-blue-600',
    linkText: 'text-blue-600 hover:text-blue-800',
    border: 'border-blue-100',
  },
  green: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-600',
    linkText: 'text-emerald-600 hover:text-emerald-800',
    border: 'border-emerald-100',
  },
  orange: {
    bg: 'bg-amber-50',
    text: 'text-amber-600',
    linkText: 'text-amber-600 hover:text-amber-800',
    border: 'border-amber-100',
  },
  red: {
    bg: 'bg-rose-50',
    text: 'text-rose-600',
    linkText: 'text-rose-600 hover:text-rose-800',
    border: 'border-rose-100',
  },
  purple: {
    bg: 'bg-purple-50',
    text: 'text-purple-600',
    linkText: 'text-purple-600 hover:text-purple-800',
    border: 'border-purple-100',
  },
  turquoise: {
    bg: 'bg-teal-50',
    text: 'text-teal-600',
    linkText: 'text-teal-600 hover:text-teal-800',
    border: 'border-teal-100',
  },
};

export const KpiCard: React.FC<KpiItem> = ({
  label,
  value,
  isCurrency,
  iconName,
  color,
  variation,
  link,
}) => {
  const IconComponent = iconMap[iconName] || Box;
  const colors = colorStyles[color] || colorStyles.blue;

  const displayValue =
    typeof value === 'number' && isCurrency ? formatCurrency(value) : value.toString();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 sm:p-5 flex flex-col justify-between transition-all hover:shadow-md hover:border-slate-200">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            {label}
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1 tracking-tight">
            {displayValue}
          </h3>
        </div>

        <div className={`p-2.5 rounded-xl ${colors.bg} ${colors.text} shrink-0 border ${colors.border}`}>
          <IconComponent className="w-5 h-5" />
        </div>
      </div>

      <div className="pt-2 border-t border-slate-50 flex items-center justify-between text-xs font-medium">
        {variation ? (
          <div className="flex items-center gap-1">
            <span
              className={`inline-flex items-center gap-0.5 font-bold px-1.5 py-0.5 rounded ${
                variation.isPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
              }`}
            >
              {variation.isPositive ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              {variation.isPositive ? '↑' : '↓'} {variation.percentage}%
            </span>
            <span className="text-[11px] text-slate-400">{variation.periodText}</span>
          </div>
        ) : link ? (
          <Link
            to={link.url}
            className={`inline-flex items-center gap-1 text-xs font-semibold ${colors.linkText} transition-colors group`}
          >
            <span>{link.label}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        ) : (
          <span className="text-slate-400 text-[11px]">Mise à jour directe</span>
        )}
      </div>
    </div>
  );
};
