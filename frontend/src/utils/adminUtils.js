export {
  formatCurrency,
  formatDate,
  formatRelativeTime,
  formatOrderId as truncateOrderId,
  formatStatus,
  getStatusColor,
} from './formatters';

export const formatEnumLabel = (value) => {
  const labels = {
    ac: 'AC',
    water_tank: 'Water Tank',
  };

  if (labels[value]) return labels[value];

  if (!value) return '—';
  const text = String(value);
  return text.charAt(0).toUpperCase() + text.slice(1);
};
