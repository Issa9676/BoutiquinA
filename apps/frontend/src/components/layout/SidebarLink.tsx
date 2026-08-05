import React from 'react';
import { Link } from 'react-router-dom';

interface SidebarLinkProps {
  label: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
  isActive: boolean;
  badge?: number;
  onClick?: () => void;
  isCollapsed?: boolean;
}

export const SidebarLink: React.FC<SidebarLinkProps> = ({
  label,
  path,
  icon: Icon,
  isActive,
  badge,
  onClick,
  isCollapsed = false,
}) => {
  if (isCollapsed) {
    return (
      <Link
        to={path}
        onClick={onClick}
        title={label}
        className={`group relative flex items-center justify-center w-11 h-11 mx-auto rounded-xl transition-all ${
          isActive
            ? 'bg-white text-indigo-900 font-bold shadow-md ring-1 ring-white/20'
            : 'text-slate-300 hover:bg-white/10 hover:text-white'
        }`}
      >
        <Icon
          className={`w-5 h-5 transition-colors ${
            isActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-200'
          }`}
        />

        {/* Badge Dot or Count */}
        {badge !== undefined && badge > 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 text-[9px] font-black bg-rose-500 text-white rounded-full flex items-center justify-center shadow-xs">
            {badge > 9 ? '9+' : badge}
          </span>
        )}

        {/* Floating Tooltip on Hover */}
        <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-lg shadow-xl border border-slate-700 whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
          {label}
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={path}
      onClick={onClick}
      className={`group flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
        isActive
          ? 'bg-white text-blue-900 font-semibold shadow-xs'
          : 'text-slate-300 hover:bg-white/10 hover:text-white'
      }`}
    >
      <div className="flex items-center gap-3">
        <Icon
          className={`w-4 h-4 transition-colors ${
            isActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-200'
          }`}
        />
        <span>{label}</span>
      </div>

      {badge !== undefined && badge > 0 && (
        <span
          className={`px-1.5 py-0.5 text-[10px] font-bold rounded-full ${
            isActive ? 'bg-rose-500 text-white' : 'bg-rose-500/80 text-white'
          }`}
        >
          {badge}
        </span>
      )}
    </Link>
  );
};

