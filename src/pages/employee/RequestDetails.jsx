import { ArrowLeft, Building2, CalendarDays, UserRound } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import StatusBadge from '../../components/common/StatusBadge.jsx';
import RequestTimeline from '../../components/requests/RequestTimeline.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { useRequests } from '../../hooks/useRequests.js';
import { formatDate } from '../../utils/formatDate.js';
import NotFound from '../NotFound.jsx';

export default function RequestDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const { requests } = useRequests();
  const request = requests.find((item) => item.id === id);
  const canView = request && (
    user.role === 'Admin' ||
    (user.role === 'Employee' && request.employee_id === user.id) ||
    (user.role === 'Manager' && request.department === user.department)
  );
  if (!canView) return <NotFound message="This request is unavailable in your demo workspace." />;
  const backPath = user.role === 'Manager' ? '/manager/team' : user.role === 'Admin' ? '/admin' : '/employee/requests';
  return (
    <div className="page-stack">
      <Link className="back-link" to={backPath}><ArrowLeft size={16} /> Back to requests</Link>
      <div className="detail-header"><div><div className="request-id">{request.id} <span>·</span> {request.category}</div><h1>{request.title}</h1><p>Submitted {formatDate(request.created_at)} by {request.employee_name || 'You'}</p></div><StatusBadge>{request.approval_status}</StatusBadge></div>
      <div className="detail-grid">
        <div className="page-stack">
          <section className="panel detail-section"><div className="section-heading"><div><h2>Request details</h2><p>Information provided by the employee.</p></div></div><p className="detail-description">{request.description}</p><div className="summary-box"><div className="eyebrow">DEMO SUMMARY</div><p>{request.ai_summary}</p><small>Example data only. No AI service is connected.</small></div></section>
          <section className="panel detail-section"><h2>Activity</h2><RequestTimeline history={request.history} /></section>
        </div>
        <aside className="panel detail-aside"><h2>Request overview</h2><DetailRow icon={Building2} label="Department" value={request.department} /><DetailRow icon={UserRound} label="Assigned to" value={request.assigned_to || 'Unassigned'} /><DetailRow icon={CalendarDays} label="Submitted" value={formatDate(request.created_at)} /><div className="aside-divider" /><div className="aside-status-row"><span>Priority</span><b className={`priority-label priority-${request.priority.toLowerCase()}`}>{request.priority}</b></div><div className="aside-status-row"><span>Work status</span><StatusBadge>{request.work_status}</StatusBadge></div>{request.approval_comment && <div className="manager-comment"><strong>Manager note</strong><p>{request.approval_comment}</p></div>}</aside>
      </div>
    </div>
  );
}

function DetailRow({ icon: Icon, label, value }) {
  return <div className="detail-row"><span className="detail-row-icon"><Icon size={16} /></span><div><small>{label}</small><strong>{value}</strong></div></div>;
}
