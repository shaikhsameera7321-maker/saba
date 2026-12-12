import { useRequests } from '../../hooks/useRequests.js';
import { useAuth } from '../../hooks/useAuth.js';

export default function ManageEmployees() {
  const { requests } = useRequests();
  const { getDemoUsers } = useAuth();
  const employees = getDemoUsers();
  return <div className="page-stack"><div className="eyebrow">ADMIN WORKSPACE</div><div className="page-heading-row"><div><h1>Employees</h1><p>Demo directory and request activity.</p></div><span className="read-only-tag">READ ONLY DEMO</span></div><section className="panel"><div className="table-scroll"><table className="request-table"><thead><tr><th>Employee</th><th>Role</th><th>Department</th><th>Requests</th><th>Email</th></tr></thead><tbody>{employees.map((user) => <tr key={user.id}><td><div className="person-cell"><span className="avatar">{user.full_name.split(' ').map((part) => part[0]).join('')}</span><strong>{user.full_name}</strong></div></td><td><span className="role-tag">{user.role}</span></td><td>{user.department}</td><td>{requests.filter((request) => request.employee_id === user.id).length}</td><td>{user.email}</td></tr>)}</tbody></table></div><p className="panel-footnote">Employee management is a visual frontend demo. Changes are not persisted to an organization system.</p></section></div>;
}
