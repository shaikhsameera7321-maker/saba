import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import StatusBadge from '../common/StatusBadge.jsx';
import { formatDate } from '../../utils/formatDate.js';

export default function RequestTable({ requests, showEmployee = false, emptyMessage = 'No requests to show yet.', getRequestHref }) {
  if (!requests.length) return <div className="empty-state"><div className="empty-icon">◎</div><h3>Nothing here yet</h3><p>{emptyMessage}</p></div>;
  return (
    <div className="table-scroll">
      <table className="request-table">
        <thead><tr><th>Request</th>{showEmployee && <th>Employee</th>}<th>Category</th><th>Priority</th><th>Submitted</th><th>Approval</th><th /></tr></thead>
        <tbody>
          {requests.map((request) => {
            const href = getRequestHref ? getRequestHref(request) : `/requests/${request.id}`;
            return (
            <tr key={request.id}>
              <td><Link className="table-title" to={href}>{request.title}<small>{request.id}</small></Link></td>
              {showEmployee && <td>{request.employee_name}</td>}
              <td>{request.category}</td><td><span className={`priority-label priority-${request.priority.toLowerCase()}`}>{request.priority}</span></td>
              <td>{formatDate(request.created_at)}</td><td><StatusBadge>{request.approval_status}</StatusBadge></td>
              <td><Link className="table-open" aria-label={`View ${request.id}`} to={href}><ArrowUpRight size={17} /></Link></td>
            </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
