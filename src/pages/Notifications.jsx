import { Bell, CheckCheck } from 'lucide-react';
import { useNotifications } from '../hooks/useNotifications.js';
import { useAuth } from '../hooks/useAuth.js';
import { markNotificationRead } from '../services/notificationService.js';
import { formatDate } from '../utils/formatDate.js';
import { Link } from 'react-router-dom';

export default function Notifications() {
  const { user } = useAuth();
  const { notifications, refresh } = useNotifications(user.id);
  function markRead(id) {
    markNotificationRead(id);
    window.dispatchEvent(new Event('workflow-notifications-updated'));
    refresh();
  }
  return <div className="page-stack"><div className="eyebrow">YOUR WORKSPACE</div><div className="page-heading-row"><div><h1>Notifications</h1><p>Updates about your requests and team activity.</p></div>{notifications.some((item) => !item.is_read) && <button className="text-button" onClick={() => { notifications.filter((item) => !item.is_read).forEach((item) => markNotificationRead(item.id)); window.dispatchEvent(new Event('workflow-notifications-updated')); refresh(); }}><CheckCheck size={16} /> Mark all as read</button>}</div>
    <section className="panel notification-list">{notifications.length ? notifications.map((item) => <article className={`notification-item ${!item.is_read ? 'notification-unread' : ''}`} key={item.id}><span className="notification-icon"><Bell size={17} /></span><div className="notification-copy"><p>{item.message}</p><small>{formatDate(item.created_at)} · {item.request_id}</small><Link to={`/requests/${item.request_id}`}>View request</Link></div>{!item.is_read && <button className="mark-read" onClick={() => markRead(item.id)}>Mark read</button>}</article>) : <div className="empty-state"><div className="empty-icon"><Bell size={22} /></div><h3>You’re all caught up</h3><p>Request updates will appear here.</p></div>}</section>
  </div>;
}
