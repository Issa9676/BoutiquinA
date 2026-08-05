/**
 * Formate un nombre en Franc CFA (FCFA) avec un espace comme séparateur de milliers.
 * Exemple: 125000 -> "125 000 FCFA"
 */
export function formatCurrency(amount: number): string {
  if (isNaN(amount)) return '0 FCFA';
  const formatted = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${formatted} FCFA`;
}
