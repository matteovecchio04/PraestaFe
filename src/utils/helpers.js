export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('it-IT', {
    day: 'numeric', month: 'long', year: 'numeric',
  });
}

export function formatShortDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('it-IT', {
    day: 'numeric', month: 'short',
  });
}

export function daysBetween(start, end) {
  const diff = new Date(end) - new Date(start);
  return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(amount);
}

export function truncate(str, max = 80) {
  return str.length <= max ? str : str.slice(0, max).trimEnd() + '…';
}

export function getStatusColor(status) {
  const map = {
    pending:   'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
    accepted:  'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
    rejected:  'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
    completed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
    cancelled: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
  };
  return map[status] ?? map.cancelled;
}

export function getStatusLabel(status) {
  const map = {
    pending:   'In attesa',
    accepted:  'Accettata',
    rejected:  'Rifiutata',
    completed: 'Completata',
    cancelled: 'Annullata',
  };
  return map[status] ?? status;
}

export function initials(name = '') {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}
