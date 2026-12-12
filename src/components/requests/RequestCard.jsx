import { ArrowUpRight, CalendarDays } from 'lucide-react';
import { Link } from 'react-router-dom';
import StatusBadge from '../common/StatusBadge.jsx';
import { formatDate } from '../../utils/formatDate.js';

export default function RequestCard({ request }) {
  return (
    <Link className="request-card" to={`/requests/${request.id}`}>
      <div className="request-card-top"><span className="request-id">{request.id}</span><ArrowUpRight size={17} /></div>
      <h3>{request.title}</h3>
      <p>{request.ai_summary || request.description}</p>
      <div className="request-card-meta"><span>{request.category}</span><span className={`priority-dot priority-${request.priority.toLowerCase()}`}>{request.priority}</span></div>
      <div className="request-card-bottom"><span><CalendarDays size={14} />{formatDate(request.created_at)}</span><StatusBadge>{request.approval_status}</StatusBadge></div>
    </Link>
  );
}
