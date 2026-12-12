import { Bell, BriefcaseBusiness, ClipboardCheck, LayoutDashboard, LogOut, PlusCircle, Users } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';

const navByRole = {
  Employee: [
    { to: '/employee', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/employee/requests', label: 'My requests', icon: BriefcaseBusiness },
    { to: '/employee/submit', label: 'Submit a request', icon: PlusCircle },
    { to: '/notifications', label: 'Notifications', icon: Bell },
  ],
  Manager: [
    { to: '/manager', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/manager/approvals', label: 'Approvals', icon: ClipboardCheck },
    { to: '/manager/team', label: 'Team requests', icon: BriefcaseBusiness },
    { to: '/notifications', label: 'Notifications', icon: Bell },
  ],
  Admin: [
    { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/admin/employees', label: 'Employees', icon: Users },
    { to: '/admin/departments', label: 'Departments', icon: BriefcaseBusiness },
    { to: '/admin/analytics', label: 'Analytics', icon: ClipboardCheck },
    { to: '/notifications', label: 'Notifications', icon: Bell },
  ],
};

export default function Sidebar({ mobileOpen, onNavigate }) {
  const { user, signOut } = useAuth();
  return (
    <>
      {mobileOpen && <button className="sidebar-scrim" aria-label="Close navigation" onClick={onNavigate} />}
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <NavLink to={`/${user.role.toLowerCase()}`} className="brand" onClick={onNavigate}>
          <img src="/logo.svg" alt="" /><span>WorkFlow <b>AI</b></span>
        </NavLink>
        <div className="nav-section-label">WORKSPACE</div>
        <nav className="side-nav">
          {(navByRole[user.role] || []).map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={onNavigate} className={({ isActive }) => `nav-link ${isActive ? 'nav-active' : ''}`}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-help"><span className="help-dot" /><div><strong>Demo workspace</strong><small>Frontend preview mode</small></div></div>
          <button className="nav-link signout-link" onClick={signOut}><LogOut size={18} /><span>Sign out</span></button>
        </div>
      </aside>
    </>
  );
}
