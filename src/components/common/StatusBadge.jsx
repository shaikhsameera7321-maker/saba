export default function StatusBadge({ children }) {
  const key = String(children || '').toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
  return <span className={`status-badge status-${key}`}>{children}</span>;
}
