import React from 'react';
import { Badge, BadgeVariant } from './Badge';

interface StatusBadgeProps {
  status: string;
  customVariant?: BadgeVariant;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  customVariant,
  className = '',
}) => {
  let variant: BadgeVariant = 'neutral';

  if (customVariant) {
    variant = customVariant;
  } else {
    const s = status.toLowerCase();
    if (['payé', 'in_stock', 'en stock', 'à jour', 'livré', 'actif'].includes(s)) {
      variant = 'success';
    } else if (['low_stock', 'stock faible', 'partiel', 'en attente', 'crédit'].includes(s)) {
      variant = 'warning';
    } else if (['out_of_stock', 'rupture', 'en retard', 'annulé', 'inactif', 'danger'].includes(s)) {
      variant = 'danger';
    } else if (['espèces', 'reçu client'].includes(s)) {
      variant = 'info';
    }
  }

  const formatText = (text: string) => {
    switch (text) {
      case 'in_stock':
        return 'En stock';
      case 'low_stock':
        return 'Stock faible';
      case 'out_of_stock':
        return 'Rupture';
      default:
        return text;
    }
  };

  return <Badge variant={variant} className={className}>{formatText(status)}</Badge>;
};
