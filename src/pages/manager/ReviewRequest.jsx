import { useEffect, useState } from 'react';
import { ArrowLeft, Check, CircleHelp, X } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Button from '../../components/common/Button.jsx';
import Input from '../../components/common/Input.jsx';
import Modal from '../../components/common/Modal.jsx';
import RequestTimeline from '../../components/requests/RequestTimeline.jsx';
import StatusBadge from '../../components/common/StatusBadge.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { useRequests } from '../../hooks/useRequests.js';
import { processDemoApproval } from '../../services/approvalService.js';
import { updateRequest } from '../../services/requestService.js';
import { WORK_STATUSES } from '../../utils/constants.js';
import NotFound from '../NotFound.jsx';

export default function ReviewRequest() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { requests, refresh } = useRequests();
  const request = requests.find((item) => item.id === id);
  const [dialog, setDialog] = useState('');
  const [comments, setComments] = useState('');
  const [error, setError] = useState('');
  const [workStatus, setWorkStatus] = useState(request?.work_status || 'Not Started');
  useEffect(() => {
    setWorkStatus(request?.work_status || 'Not Started');
  }, [request?.work_status]);
  if (!request || request.department !== user.department) {
    return <NotFound message="This request is unavailable in your demo workspace." />;
  }

  function decide(decision) {
    try {
      processDemoApproval(request.id, decision, comments.trim(), user);
      refresh();
      navigate('/manager/approvals');
    } catch (issue) {
      setError(issue.message);
    }
  }

  function saveWorkStatus() {
    try {
      updateRequest(request.id, { work_status: workStatus }, `Work status changed to ${workStatus}`);
      window.dispatchEvent(new Event('workflow-requests-updated'));
      refresh();
      setError('');
    } catch {
      setError('The work status could not be saved in this browser.');
    }
  }

  return <div className="page-stack"><Link className="back-link" to="/manager/approvals"><ArrowLeft size={16} /> Back to approvals</Link><div className="detail-header"><div><div className="request-id">{request.id} · {request.employee_name}</div><h1>{request.title}</h1><p>{request.category} · Routed to {request.department}</p></div><StatusBadge>{request.approval_status}</StatusBadge></div>
    <div className="detail-grid"><div className="page-stack"><section className="panel detail-section"><h2>Request description</h2><p className="detail-description">{request.description}</p><div className="summary-box"><div className="eyebrow">DEMO SUMMARY</div><p>{request.ai_summary}</p><small>Sample summary only; no AI integration is active.</small></div></section><section className="panel detail-section"><h2>Request history</h2><RequestTimeline history={request.history} /></section></div>
      <aside className="panel review-panel"><div className="eyebrow">YOUR DECISION</div><h2>Review request</h2><p>Choose an action to update the employee’s request status.</p><Input as="textarea" label="Comment (optional)" value={comments} onChange={(event) => setComments(event.target.value)} placeholder="Add context for the employee…" rows={4} />{error && <p className="form-error">{error}</p>}{request.approval_status === 'Pending' && <><Button className="decision-button" onClick={() => decide('Approved')}><Check size={16} /> Approve request</Button><Button className="decision-button" variant="secondary" onClick={() => setDialog('More Information Required')}><CircleHelp size={16} /> Request more info</Button><Button className="decision-button" variant="danger" onClick={() => setDialog('Rejected')}><X size={16} /> Reject request</Button></>}{request.approval_status === 'Approved' && <><label className="field"><span className="field-label">Work status</span><select className="input" value={workStatus} onChange={(event) => setWorkStatus(event.target.value)}>{WORK_STATUSES.map((status) => <option key={status}>{status}</option>)}</select></label><Button className="decision-button" onClick={saveWorkStatus}>Update work status</Button></>}<small className="demo-caption">Updates are saved to this browser only.</small></aside>
    </div>
    <Modal open={Boolean(dialog)} title={`${dialog}?`} onClose={() => setDialog('')}><p className="muted">This will update the request and add a notification in the local demo. Continue?</p><div className="modal-actions"><Button variant="secondary" onClick={() => setDialog('')}>Cancel</Button><Button variant={dialog === 'Rejected' ? 'danger' : 'primary'} onClick={() => decide(dialog)}>Confirm {dialog.toLowerCase()}</Button></div></Modal>
  </div>;
}
