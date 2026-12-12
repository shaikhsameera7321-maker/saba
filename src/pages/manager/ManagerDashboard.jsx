import { ArrowRight, CheckCheck, Clock3, Inbox, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import StatisticCard from '../../components/common/StatisticCard.jsx';
import RequestTable from '../../components/requests/RequestTable.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { useRequests } from '../../hooks/useRequests.js';

export default function ManagerDashboard() {
  const { user } = useAuth();
  const { requests } = useRequests();
  const departmentRequests = requests.filter((request) => request.department === user.department);
  const pending = departmentRequests.filter((request) => request.approval_status === 'Pending');
  const recent = [...departmentRequests].sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at)).slice(0, 5);
  return (
    <div className="page-stack">
      <div className="page-heading-row"><div><div className="eyebrow">MANAGER WORKSPACE · {user.department.toUpperCase()}</div><h1>Team overview</h1><p>Review and manage requests routed to your department.</p></div><Link to="/manager/approvals" className="button button-primary">Review approvals <ArrowRight size={16} /></Link></div>
      <div className="stats-grid">
        <StatisticCard icon={Clock3} label="Pending approvals" value={pending.length} note="Needs a decision" tone="amber" index={0} />
        <StatisticCard icon={CheckCheck} label="Approved requests" value={departmentRequests.filter((item) => item.approval_status === 'Approved').length} note="Cleared by your team" tone="green" index={1} />
        <StatisticCard icon={XCircle} label="Rejected requests" value={departmentRequests.filter((item) => item.approval_status === 'Rejected').length} note="Declined by your team" tone="amber" index={2} />
        <StatisticCard icon={Inbox} label="Team requests" value={departmentRequests.length} note={`Routed to ${user.department}`} tone="blue" index={3} />
      </div>
      <section className="panel">
        <div className="section-heading panel-heading"><div><h2>Pending approvals</h2><p>Review requests waiting for an approval decision.</p></div><Link to="/manager/approvals" className="text-link">View queue <ArrowRight size={15} /></Link></div>
        <RequestTable requests={pending} showEmployee getRequestHref={(request) => `/manager/review/${request.id}`} emptyMessage="You’re all caught up. New requests will show here." />
      </section>
      <section className="panel">
        <div className="section-heading panel-heading"><div><h2>Recent team activity</h2><p>Latest updates across your department.</p></div><Link to="/manager/team" className="text-link">All team requests <ArrowRight size={15} /></Link></div>
        <RequestTable requests={recent} showEmployee getRequestHref={(request) => `/manager/review/${request.id}`} emptyMessage="Team activity will appear here." />
      </section>
    </div>
  );
}
