import { Building2, Users, ClipboardList } from 'lucide-react';
import { DEPARTMENTS } from '../../utils/constants.js';
import { useRequests } from '../../hooks/useRequests.js';

export default function ManageDepartments() {
  const { requests } = useRequests();
  const descriptions = { HR: 'People operations, leave and employee support.', IT: 'Technology support, equipment and software access.', Finance: 'Payroll and financial operations.', Administration: 'Facilities and workplace services.' };
  return <div className="page-stack"><div className="eyebrow">ADMIN WORKSPACE</div><div className="page-heading-row"><div><h1>Departments</h1><p>View teams and their current request workload.</p></div><span className="read-only-tag">READ ONLY DEMO</span></div><div className="department-grid">{DEPARTMENTS.map((department) => <article className="department-card" key={department}><div className="department-card-icon"><Building2 size={20} /></div><h2>{department}</h2><p>{descriptions[department]}</p><div className="department-meta"><span><ClipboardList size={15} />{requests.filter((item) => item.department === department).length} requests</span><span><Users size={15} />Team</span></div></article>)}</div></div>;
}
