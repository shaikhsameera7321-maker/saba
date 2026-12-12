import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Sidebar from './Sidebar.jsx';

export default function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  return (
    <div className="app-shell">
      <Sidebar mobileOpen={mobileOpen} onNavigate={() => setMobileOpen(false)} />
      <div className="main-shell">
        <Navbar onMenuClick={() => setMobileOpen(true)} />
        <main className="page-content"><div key={location.pathname} className="route-transition"><Outlet /></div></main>
      </div>
    </div>
  );
}
