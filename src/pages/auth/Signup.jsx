import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button.jsx';
import Input from '../../components/common/Input.jsx';
import PasswordInput from '../../components/common/PasswordInput.jsx';
import AuthLayout from '../../components/layout/AuthLayout.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { getDashboardPath } from '../../utils/roleHelpers.js';

const initialErrors = { name: '', email: '', password: '', confirmPassword: '' };

export default function Signup() {
  const { user, signUp } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState(initialErrors);

  if (user) return <Navigate to={getDashboardPath(user.role)} replace />;

  function submit(event) {
    event.preventDefault();
    const nextErrors = { ...initialErrors };
    if (!name.trim()) nextErrors.name = 'Enter your full name.';
    if (!email.trim()) nextErrors.email = 'Enter your company email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = 'Enter a valid email address.';
    if (!password) nextErrors.password = 'Set a password.';
    else if (password.length < 8 || !/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/\d/.test(password)) {
      nextErrors.password = 'Use at least 8 characters, including uppercase, lowercase, and a number.';
    }
    if (!confirmPassword) nextErrors.confirmPassword = 'Confirm your password.';
    else if (password !== confirmPassword) nextErrors.confirmPassword = 'Passwords do not match.';
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    const result = signUp({ fullName: name, email, password });
    if (result.error === 'email-exists') {
      setErrors({ ...initialErrors, email: 'An account with this email already exists. Sign in instead.' });
      return;
    }
    if (result.error) {
      setErrors({ ...initialErrors, email: 'Check the details and try again.' });
      return;
    }
    navigate('/login', { replace: true, state: { registered: true, email: result.user.email } });
  }

  return (
    <AuthLayout>
      <section className="auth-card">
        <div className="eyebrow">GET STARTED</div>
        <h2>Create your account</h2>
        <p className="auth-subtitle">Join your team’s operations workspace.</p>
        <form onSubmit={submit} noValidate>
          <Input
            label="Full name"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(event) => { setName(event.target.value); setErrors((current) => ({ ...current, name: '' })); }}
            placeholder="Your full name"
            error={errors.name}
            required
          />
          <Input
            label="Company email"
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(event) => { setEmail(event.target.value); setErrors((current) => ({ ...current, email: '' })); }}
            placeholder="you@company.com"
            error={errors.email}
            required
          />
          <PasswordInput
            label="Set password"
            name="new-password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => { setPassword(event.target.value); setErrors((current) => ({ ...current, password: '' })); }}
            placeholder="At least 8 characters"
            error={errors.password}
            required
          />
          <PasswordInput
            label="Confirm password"
            name="confirm-password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(event) => { setConfirmPassword(event.target.value); setErrors((current) => ({ ...current, confirmPassword: '' })); }}
            placeholder="Re-enter your password"
            error={errors.confirmPassword}
            required
          />
          <p className="password-hint"><Check size={13} /> 8+ characters, with uppercase, lowercase, and a number.</p>
          <Button className="auth-submit" type="submit">Create account <ArrowRight size={17} /></Button>
        </form>
        <p className="demo-note">Demo account is held in memory for this session only. No real account is created.</p>
        <p className="auth-footer">Already have an account? <Link to="/login">Sign in</Link></p>
      </section>
    </AuthLayout>
  );
}
