import React from 'react';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  badgeCount?: number;
  label?: string;
  variant?: 'default' | 'ghost' | 'outline' | 'primary';
  size?: 'sm' | 'md' | 'lg';
}

const variantStyles = {
  default: 'bg-slate-100 hover:bg-slate-200 text-slate-700',
  ghost: 'hover:bg-slate-100 text-slate-600 hover:text-slate-900',
  outline: 'border border-slate-200 hover:bg-slate-50 text-slate-700',
  primary: 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm',
};

const sizeStyles = {
  sm: 'p-1.5 text-xs',
  md: 'p-2 text-sm',
  lg: 'p-2.5 text-base',
};

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  badgeCount,
  label,
  variant = 'ghost',
  size = 'md',
  className = '',
  ...props
}) => {
  return (
    <button
      type="button"
      aria-label={label || 'Action'}
      className={`relative inline-flex items-center justify-center rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-50 disabled:pointer-events-none ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {icon}
      {badgeCount !== undefined && badgeCount > 0 && (
        <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white shadow-sm ring-2 ring-white">
          {badgeCount > 99 ? '99+' : badgeCount}
        </span>
      )}
    </button>
  );
};
