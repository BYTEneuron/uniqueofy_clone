const INR_FORMATTER = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const STATUS_LABELS = {
  pending_review: 'Pending Review',
  confirmed: 'Confirmed',
  completed: 'Completed',
  cancelled: 'Cancelled',
  unpaid: 'Unpaid',
  paid: 'Paid',
};

const STATUS_COLORS = {
  pending_review: 'amber',
  confirmed: 'blue',
  completed: 'green',
  cancelled: 'red',
  paid: 'green',
  unpaid: 'red',
};

function safeDate(dateString) {
  if (!dateString) return null;
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed;
}

export function formatOrderId(id) {
  if (!id) return '—';
  return String(id).slice(-8).toUpperCase();
}

export function formatCurrency(amount) {
  const value = Number(amount);
  if (!value || !Number.isFinite(value)) return '₹0';
  return INR_FORMATTER.format(value);
}

export function formatDate(dateString) {
  const date = safeDate(dateString);
  if (!date) return '—';

  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function formatServiceDate(dateString) {
  if (!dateString) return '—';

  try {
    const normalized = String(dateString);
    // Prevent appending time when the backend already sends a full ISO datetime string.
    const safeString = normalized.includes('T') ? normalized : `${normalized}T00:00:00`;
    const date = new Date(safeString);
    if (Number.isNaN(date.getTime())) return '—';

    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(date);
  } catch (_error) {
    return '—';
  }
}

export function formatRelativeTime(dateString) {
  const date = safeDate(dateString);
  if (!date) return '—';

  const diffSeconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diffSeconds < 60) return 'just now';

  const minutes = Math.floor(diffSeconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} day${days === 1 ? '' : 's'} ago`;

  return formatDate(dateString);
}

export function formatStatus(status) {
  if (!status) return '—';
  if (STATUS_LABELS[status]) return STATUS_LABELS[status];

  const text = String(status);
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function getStatusColor(status) {
  return STATUS_COLORS[status] || 'gray';
}
