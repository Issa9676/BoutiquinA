/**
 * Formate une date en chaîne lisible (ex: "18 Mai 2025" ou "18/05/2025 14:30")
 */
export function formatDate(dateString: string | Date, includeTime: boolean = false): string {
  const date = typeof dateString === 'string' ? new Date(dateString) : dateString;
  if (isNaN(date.getTime())) return typeof dateString === 'string' ? dateString : '';

  const day = date.getDate().toString().padStart(2, '0');
  const monthNames = [
    'Janv.', 'Févr.', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'
  ];
  const month = monthNames[date.getMonth()];
  const year = date.getFullYear();

  if (includeTime) {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${day} ${month} ${year} à ${hours}:${minutes}`;
  }

  return `${day} ${month} ${year}`;
}

export function formatDateShort(dateString: string | Date): string {
  const date = typeof dateString === 'string' ? new Date(dateString) : dateString;
  if (isNaN(date.getTime())) return typeof dateString === 'string' ? dateString : '';
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  return `${day}/${month}`;
}
