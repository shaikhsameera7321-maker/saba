export function formatDate(value) {
  if (!value) return '—';
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value));
}

export function formatRelativeDate(value) {
  const date = new Date(value);
  const days = Math.round((date - new Date()) / 86400000);
  if (days === 0) return 'Today';
  if (days === -1) return 'Yesterday';
  return formatDate(value);
}
