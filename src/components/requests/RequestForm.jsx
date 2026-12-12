import { useState } from 'react';
import { ArrowLeft, ArrowRight, Info } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../common/Button.jsx';
import Input from '../common/Input.jsx';
import { CATEGORIES, DEPARTMENTS, PRIORITIES } from '../../utils/constants.js';
import { validateRequest } from '../../utils/validators.js';
import { createRequest } from '../../services/requestService.js';

const departmentByCategory = {
  Leave: 'HR',
  'IT Support': 'IT',
  'IT Equipment': 'IT',
  'Software Access': 'IT',
  Payroll: 'Finance',
  'Office Facilities': 'Administration',
  Other: 'Administration',
};

export default function RequestForm({ user }) {
  const [values, setValues] = useState({ title: '', description: '', category: 'IT Support', priority: 'Medium' });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const navigate = useNavigate();
  const department = departmentByCategory[values.category] || DEPARTMENTS[0];

  function change(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
    setErrors((current) => ({ ...current, [event.target.name]: '' }));
  }

  function submit(event) {
    event.preventDefault();
    const nextErrors = validateRequest(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    try {
      const request = createRequest({ ...values, department }, user);
      window.dispatchEvent(new Event('workflow-requests-updated'));
      navigate(`/requests/${request.id}`);
    } catch {
      setSubmitError('The demo request could not be saved in this browser. Check storage settings and try again.');
    }
  }

  return (
    <form className="form-card request-form" onSubmit={submit}>
      <div className="form-intro"><h2>Tell us what you need</h2><p>Share the details and we’ll get your request to the right team.</p></div>
      <Input label="Request title" name="title" value={values.title} onChange={change} placeholder="e.g. Laptop replacement" maxLength={100} error={errors.title} />
      <Input as="textarea" label="Description" name="description" value={values.description} onChange={change} placeholder="Describe what you need and include any useful context…" rows={5} error={errors.description} />
      <div className="form-grid">
        <label className="field"><span className="field-label">Category</span><select className="input" name="category" value={values.category} onChange={change}>{CATEGORIES.map((category) => <option key={category}>{category}</option>)}</select></label>
        <label className="field"><span className="field-label">Priority</span><select className="input" name="priority" value={values.priority} onChange={change}>{PRIORITIES.map((priority) => <option key={priority}>{priority}</option>)}</select></label>
      </div>
      <div className="routing-preview"><Info size={17} /><div><strong>Suggested team: {department}</strong><span>Routing preview based on the selected category. Demo mode only.</span></div></div>
      {submitError && <p className="form-error">{submitError}</p>}
      <div className="form-actions"><Link className="text-link" to="/employee"> <ArrowLeft size={15} /> Cancel</Link><Button type="submit">Submit request <ArrowRight size={16} /></Button></div>
    </form>
  );
}
