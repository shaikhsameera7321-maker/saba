import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import RequestFilters from '../../components/requests/RequestFilters.jsx';
import RequestTable from '../../components/requests/RequestTable.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { useRequests } from '../../hooks/useRequests.js';

export default function MyRequests() {
  const { user } = useAuth();
  const { requests } = useRequests();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [category, setCategory] = useState('');
  const filtered = useMemo(() => requests.filter((request) =>
    request.employee_id === user.id &&
    (!search || `${request.title} ${request.id} ${request.description}`.toLowerCase().includes(search.toLowerCase())) &&
    (!status || request.approval_status === status) &&
    (!category || request.category === category),
  ), [requests, user.id, search, status, category]);
  return <div className="page-stack"><div className="page-heading-row"><div><div className="eyebrow">EMPLOYEE WORKSPACE</div><h1>My requests</h1><p>All your requests and their latest status.</p></div><Link className="button button-primary" to="/employee/submit"><Plus size={17} /> New request</Link></div><section className="panel"><RequestFilters {...{ search, setSearch, status, setStatus, category, setCategory }} /><RequestTable requests={filtered} emptyMessage="Try changing your filters or submit your first request." /></section></div>;
}
