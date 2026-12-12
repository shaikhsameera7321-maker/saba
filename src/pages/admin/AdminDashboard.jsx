import { Activity, ArrowRight, Building2, CircleCheck, Clock3, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import StatisticCard from '../../components/common/StatisticCard.jsx';
import RequestTable from '../../components/requests/RequestTable.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { useRequests } from '../../hooks/useRequests.js';

export default function AdminDashboard() {
  const { getDemoUserCount } = useAuth();
  const { requests } = useRequests();
  const departments = ['HR', 'IT', 'Finance', 'Administration'];
  const recent = [...requests].sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at)).slice(0, 5);
  return (
    <div className="page-stack">
      <div className="page-heading-row"><div><div className="eyebrow">ADMIN WORKSPACE</div><h1>Operations overview</h1><p>Monitor requests and department workloads across your organization.</p></div><Link to="/admin/analytics" className="button button-secondary">View analytics</Link></div>
      <div className="stats-grid">
        <StatisticCard icon={Users} label="Total employees" value={getDemoUserCount()} note="Demo workspace accounts" tone="blue" index={0} />
        <StatisticCard icon={Activity} label="Total requests" value={requests.length} note="Across all departments" tone="blue" index={1} />
        <StatisticCard icon={Clock3} label="Pending requests" value={requests.filter((item) => item.approval_status === 'Pending').length} note="Needs manager review" tone="amber" index={2} />
        <StatisticCard icon={CircleCheck} label="Completed requests" value={requests.filter((item) => item.work_status === 'Completed').length} note="Successfully resolved" tone="green" index={3} />
      </div>
      <section className="panel"><div className="section-heading panel-heading"><div><h2>Department overview</h2><p>Current request volume by department.</p></div><Link className="text-link" to="/admin/departments">Manage departments <ArrowRight size={15} /></Link></div><div className="workload-list">{departments.map((department) => { const count = requests.filter((item) => item.department === department).length; const percent = requests.length ? Math.max(8, count / requests.length * 100) : 0; return <div className="workload-row" key={department}><span>{department}</span><div className="workload-track"><i style={{ width: `${percent}%` }} /></div><strong>{count}</strong></div>; })}</div></section>
      <section className="panel"><div className="section-heading panel-heading"><div><h2>Recent organizational activity</h2><p>Latest request updates across the organization.</p></div><Link className="text-link" to="/admin/analytics">View analytics <ArrowRight size={15} /></Link></div><RequestTable requests={recent} showEmployee /></section>
    </div>
  );
}
