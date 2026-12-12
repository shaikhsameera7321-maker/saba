import { Bell, Menu, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { useNotifications } from '../../hooks/useNotifications.js';

export default function Navbar({ onMenuClick }) {
  const { user } = useAuth();
  const { notifications } = useNotifications(user?.id);
  const unread = notifications.filter((item) => !item.is_read).length;
  return (
    <header className="topbar">
      <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={onMenuClick}><Menu size={21} /></button>
      <div className="topbar-search"><Search size={17} /><span>Search requests, people…</span><kbd>⌘ K</kbd></div>
      <div className="topbar-right">
        <Link className="icon-button notification-button" aria-label="Notifications" to="/notifications"><Bell size={19} />{unread > 0 && <i />}</Link>
        <div className="user-mini"><span className="avatar">{user?.full_name?.split(' ').map((part) => part[0]).join('').slice(0, 2)}</span><div><strong>{user?.full_name}</strong><small>{user?.role}</small></div></div>
      </div>
    </header>
  );
}
