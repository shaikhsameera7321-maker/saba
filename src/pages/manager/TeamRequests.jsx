import { useMemo, useState } from 'react';
import RequestFilters from '../../components/requests/RequestFilters.jsx';
import RequestTable from '../../components/requests/RequestTable.jsx';
import { useRequests } from '../../hooks/useRequests.js';

export default function TeamRequests() {
  const { requests } = useRequests();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [category, setCategory] = useState('');
  const filtered = useMemo(() => requests.filter((item) => item.department === 'IT' &&
    (!search || `${item.title} ${item.employee_name} ${item.id}`.toLowerCase().includes(search.toLowerCase())) &&
    (!status || item.approval_status === status) && (!category || item.category === category),
  ), [requests, search, status, category]);
  return <div className="page-stack"><div className="eyebrow">MANAGER WORKSPACE</div><div className="page-heading-row"><div><h1>Team requests</h1><p>All requests routed to the IT department.</p></div></div><section className="panel"><RequestFilters {...{ search, setSearch, status, setStatus, category, setCategory }} /><RequestTable requests={filtered} showEmployee getRequestHref={(request) => `/manager/review/${request.id}`} /></section></div>;
}
