import { useMemo, useState } from 'react';
import RequestFilters from '../../components/requests/RequestFilters.jsx';
import RequestTable from '../../components/requests/RequestTable.jsx';
import { useRequests } from '../../hooks/useRequests.js';

export default function PendingApprovals() {
  const { requests } = useRequests();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('Pending');
  const [category, setCategory] = useState('');
  const filtered = useMemo(() => requests.filter((item) => item.department === 'IT' &&
    (!search || `${item.title} ${item.employee_name} ${item.id}`.toLowerCase().includes(search.toLowerCase())) &&
    (!status || item.approval_status === status) && (!category || item.category === category),
  ), [requests, search, status, category]);
  return <div className="page-stack"><div className="eyebrow">MANAGER WORKSPACE</div><div className="page-heading-row"><div><h1>Approvals</h1><p>Review IT requests and record a decision.</p></div><span className="queue-count">{filtered.length} in queue</span></div><section className="panel"><RequestFilters {...{ search, setSearch, status, setStatus, category, setCategory }} /><RequestTable requests={filtered} showEmployee getRequestHref={(request) => `/manager/review/${request.id}`} emptyMessage="No IT requests match these filters." /></section></div>;
}
