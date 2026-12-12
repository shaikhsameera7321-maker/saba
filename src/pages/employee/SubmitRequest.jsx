import { ChevronRight, FilePlus2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import RequestForm from '../../components/requests/RequestForm.jsx';
import { useAuth } from '../../hooks/useAuth.js';

export default function SubmitRequest() {
  const { user } = useAuth();
  return <div className="page-stack narrow-page"><div className="breadcrumbs"><Link to="/employee">Home</Link><ChevronRight size={14} /><span>Submit a request</span></div><div className="page-heading"><div className="page-heading-icon"><FilePlus2 size={21} /></div><div><h1>Submit a request</h1><p>Tell us what you need and we’ll help get it sorted.</p></div></div><RequestForm user={user} /></div>;
}
