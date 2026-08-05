import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-8 pt-4 pb-6 border-t border-slate-200/60 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
      <p>© 2025 BoutiquiNa - Pièces de détachées. Tous droits réservés.</p>
      <p className="font-mono text-[11px] font-semibold text-slate-500">Version 1.0.0</p>
    </footer>
  );
};
