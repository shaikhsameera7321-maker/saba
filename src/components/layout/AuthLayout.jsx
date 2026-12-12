import { ArrowUpRight, Check, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AuthLayout({ children }) {
  return (
    <div className="auth-page">
      <div className="auth-orb auth-orb-one" />
      <div className="auth-orb auth-orb-two" />
      <Link to="/login" className="auth-brand">
        <img src="/logo.svg" alt="" />
        <span>WorkFlow <b>AI</b></span>
      </Link>
      <main className="auth-layout">
        <aside className="auth-showcase">
          <div className="auth-showcase-kicker"><Sparkles size={14} /> THE WORKSPACE THAT WORKS</div>
          <h1>Less chasing.<br /><span>More moving forward.</span></h1>
          <p>Bring requests, approvals, and people together in one clear view of work.</p>
          <div className="auth-preview">
            <div className="auth-preview-top"><span><i /> Workspace overview</span><ArrowUpRight size={17} /></div>
            <div className="auth-preview-stats">
              <div><small>Requests moving</small><strong>24</strong></div>
              <div><small>Teams connected</small><strong>08</strong></div>
            </div>
            <div className="auth-preview-progress"><span><i /></span><small>On track this week</small><Check size={14} /></div>
          </div>
          <div className="auth-showcase-note"><ShieldCheck size={16} /><span>Demo mode · your account stays in this session only</span></div>
        </aside>
        {children}
      </main>
      <div className="auth-side-note">A calmer, clearer way to keep work moving.</div>
    </div>
  );
}
