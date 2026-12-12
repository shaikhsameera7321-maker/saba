import { BarChart3, Clock3, TrendingUp } from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge.jsx';
import { useRequests } from '../../hooks/useRequests.js';

export default function Analytics() {
  const { requests } = useRequests();
  const departments = ['HR', 'IT', 'Finance', 'Administration'];
  const max = Math.max(1, ...departments.map((name) => requests.filter((item) => item.department === name).length));
  const completed = requests.filter((item) => item.work_status === 'Completed').length;
  return <div className="page-stack"><div className="eyebrow">ADMIN WORKSPACE</div><div className="page-heading-row"><div><h1>Request analytics</h1><p>A snapshot of workflow activity in the demo data.</p></div><span className="read-only-tag">SAMPLE DATA</span></div>
    <div className="stats-grid"><Stat icon={BarChart3} label="Total volume" value={requests.length} note="Requests shown in demo" /><Stat icon={TrendingUp} label="Completion rate" value={`${requests.length ? Math.round(completed / requests.length * 100) : 0}%`} note={`${completed} completed requests`} /><Stat icon={Clock3} label="Awaiting approval" value={requests.filter((item) => item.approval_status === 'Pending').length} note="Current pending queue" /></div>
    <section className="panel analytics-panel"><div className="section-heading"><div><h2>Requests by department</h2><p>Sample request volume distribution.</p></div></div><div className="bar-chart">{departments.map((name) => { const count = requests.filter((item) => item.department === name).length; return <div className="bar-column" key={name}><span className="bar-count">{count}</span><div className="bar-track"><i style={{ height: `${Math.max(8, count / max * 100)}%` }} /></div><span className="bar-label">{name}</span></div>; })}</div></section>
    <section className="panel"><div className="section-heading panel-heading"><div><h2>Request status</h2><p>Approval and fulfillment status in current sample data.</p></div></div><div className="status-summary">{['Pending', 'Approved', 'Rejected', 'More Information Required'].map((status) => <div key={status}><StatusBadge>{status}</StatusBadge><strong>{requests.filter((item) => item.approval_status === status).length}</strong></div>)}</div></section>
  </div>;
}

function Stat({ icon: Icon, label, value, note }) {
  return <div className="stat-card"><div className="stat-icon stat-blue"><Icon size={19} /></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></div>;
}
