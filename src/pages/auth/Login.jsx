import { useState } from 'react';
import { ArrowRight, LockKeyhole } from 'lucide-react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button.jsx';
import Input from '../../components/common/Input.jsx';
import PasswordInput from '../../components/common/PasswordInput.jsx';
import AuthLayout from '../../components/layout/AuthLayout.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { DEMO_USERS } from '../../data/mockData.js';
import { demoAccountPassword } from '../../services/mockAuthService.js';
import { getDashboardPath } from '../../utils/roleHelpers.js';

export default function Login() {
  const { user, signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || '');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const registered = Boolean(location.state?.registered);

  if (user) return <Navigate to={getDashboardPath(user.role)} replace />;

  function submit(event) {
    event.preventDefault();
    setError('');
    if (!email.trim()) return setError('Enter your company email.');
    if (!password) return setError('Enter your password.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError('Enter a valid email address.');

    const result = signIn(email, password);
    if (result.error === 'account-not-found') return setError('Account not found. Please create an account.');
    if (result.error === 'incorrect-password') return setError('Incorrect password. Please try again.');
    if (result.error === 'invalid-email') return setError('Enter a valid email address.');
    navigate(getDashboardPath(result.user.role), { replace: true });
  }

  function useDemoAccount(demoEmail) {
    setEmail(demoEmail);
    setPassword(demoAccountPassword);
    setError('');
  }

  return (
    <AuthLayout>
      <section className="auth-card">
        <div className="eyebrow">WELCOME BACK</div>
        <h2>Sign in to your workspace</h2>
        <p className="auth-subtitle">A clearer way to keep work moving.</p>
        {registered && <p className="form-success" role="status">Account created. You can now sign in with your new credentials.</p>}
        <form onSubmit={submit} noValidate>
          <Input
            label="Company email"
            type="email"
            name="email"
            autoComplete="username"
            value={email}
            onChange={(event) => { setEmail(event.target.value); setError(''); }}
            placeholder="you@company.com"
            required
          />
          <PasswordInput
            label="Password"
            name="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => { setPassword(event.target.value); setError(''); }}
            placeholder="Enter your password"
            required
          />
          {error && <p className="form-error" role="alert">{error}</p>}
          <Button className="auth-submit" type="submit">Sign in <ArrowRight size={17} /></Button>
        </form>
        <div className="demo-access">
          <div className="demo-access-heading"><LockKeyhole size={14} /><span>Try a demo role</span></div>
          <div className="demo-account-list">
            {DEMO_USERS.map((demo) => (
              <button type="button" className="demo-account" key={demo.id} onClick={() => useDemoAccount(demo.email)}>
                <span>{demo.role}</span><small>{demo.email}</small>
              </button>
            ))}
          </div>
          <p>Demo password: <code>{demoAccountPassword}</code></p>
        </div>
        <p className="auth-footer">New to WorkFlow AI? <Link to="/signup">Create an account</Link></p>
        <p className="demo-note">Temporary demo authentication only. Not secure for production use.</p>
      </section>
    </AuthLayout>
  );
}
