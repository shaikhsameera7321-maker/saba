import { ArrowRight, CircleCheck, Clock3, Plus, Send, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import RequestCard from '../../components/requests/RequestCard.jsx';
import StatisticCard from '../../components/common/StatisticCard.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { useRequests } from '../../hooks/useRequests.js';

export default function EmployeeDashboard() {
  const { user } = useAuth();
  const { requests, loading } = useRequests();
  const mine = requests.filter((request) => request.employee_id === user.id);
  const pending = mine.filter((request) => request.approval_status === 'Pending').length;
  const approved = mine.filter((request) => request.approval_status === 'Approved').length;
  const completed = mine.filter((request) => request.work_status === 'Completed').length;
  return (
    <div className="page-stack">
      <div className="welcome-row"><div><div className="eyebrow">EMPLOYEE WORKSPACE</div><h1>Good morning, {user.full_name.split(' ')[0]} <span className="wave">✦</span></h1><p>Here’s what’s happening with your requests.</p></div><Link className="button button-primary" to="/employee/submit"><Plus size={17} /> New request</Link></div>
      <div className="stats-grid">
        <StatisticCard icon={TrendingUp} label="Total requests" value={mine.length} note="Across all categories" tone="blue" index={0} />
        <StatisticCard icon={Clock3} label="Pending requests" value={pending} note="Awaiting a decision" tone="amber" index={1} />
        <StatisticCard icon={CircleCheck} label="Approved requests" value={approved} note="Ready to move forward" tone="green" index={2} />
        <StatisticCard icon={Send} label="Completed requests" value={completed} note="Successfully resolved" tone="blue" index={3} />
      </div>
      <section className="section-block"><div className="section-heading"><div><h2>Recent requests</h2><p>Track the latest updates from your teams.</p></div><Link className="text-link" to="/employee/requests">View all <ArrowRight size={15} /></Link></div>
        {loading ? <div className="loading-panel">Loading requests…</div> : mine.length ? <div className="request-card-grid">{mine.slice(0, 3).map((request) => <RequestCard key={request.id} request={request} />)}</div> : <div className="empty-state"><div className="empty-icon">＋</div><h3>Start with your first request</h3><p>Send your request to the right team and follow its progress here.</p><Link className="button button-primary" to="/employee/submit">Create a request</Link></div>}
      </section>
      <div className="notice-banner"><div className="notice-icon">i</div><p><strong>One place for every work request.</strong> Submit a request and follow its progress from review through completion.</p><Link to="/employee/submit" aria-label="Create a request"><ArrowRight size={18} /></Link></div>
    </div>
  );
}
