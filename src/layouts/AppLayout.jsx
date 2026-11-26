import { useMemo, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import * as Icons from "lucide-react";
import { Bell, ChevronDown, LogOut, Menu, Search, Settings, X } from "lucide-react";
import { navItems } from "../data/mockData";
import { useAuth } from "../context/AuthContext";

export default function AppLayout() {
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const visibleItems = useMemo(() => navItems.filter(item => item.roles.includes(user?.role)), [user]);
  const pageTitle = visibleItems.find(item => item.path === location.pathname)?.label || "PPT ERP";

  const signOut = () => { logout(); navigate("/login"); };

  return (
    <div className="app-shell">
      {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Close menu" />}
      <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">P</div>
          <div><strong>PPT ERP</strong><span>MANUFACTURING SUITE</span></div>
          <button className="icon-button sidebar-close" onClick={() => setMobileOpen(false)}><X size={18}/></button>
        </div>
        <div className="company-switch"><div className="company-avatar">HM</div><div><strong>HMC Manufacturing</strong><span>Plant Operations</span></div><ChevronDown size={15}/></div>
        <p className="nav-caption">WORKSPACE</p>
        <nav className="side-nav">
          {visibleItems.map(item => {
            const Icon = Icons[item.icon] || Icons.Circle;
            return <NavLink key={item.path} to={item.path} end={item.path === "/"} onClick={() => setMobileOpen(false)} className={({isActive}) => `nav-link ${isActive ? "active" : ""}`}><Icon size={18}/><span>{item.label}</span></NavLink>;
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><Icons.Headset size={17}/></div><strong>Need assistance?</strong><span>Contact your system administrator.</span></div>
          <button className="nav-link" onClick={() => navigate("/settings")}><Settings size={18}/><span>Settings</span></button>
          <div className="profile-row"><div className="profile-avatar">{user?.name?.slice(0,1) || "U"}</div><div className="profile-info"><strong>{user?.name}</strong><span>{user?.role}</span></div><button className="icon-button" onClick={signOut} title="Sign out"><LogOut size={17}/></button></div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left"><button className="icon-button menu-toggle" onClick={() => setMobileOpen(true)}><Menu size={21}/></button><div><span className="breadcrumb">Workspace /</span><strong>{pageTitle}</strong></div></div>
          <div className="topbar-actions">
            <label className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search modules..." onKeyDown={e => { if(e.key === "Enter"){ const match = visibleItems.find(i => i.label.toLowerCase().includes(query.toLowerCase())); if(match) navigate(match.path); } }}/><kbd>⌘ K</kbd></label>
            <button className="icon-button notification-button" title="Notifications"><Bell size={19}/><i/></button>
            <div className="top-user"><div className="profile-avatar">{user?.name?.slice(0,1) || "U"}</div><div><strong>{user?.name}</strong><span>{user?.role}</span></div></div>
          </div>
        </header>
        <section className="page-content"><Outlet /></section>
        <footer className="footer"><span>© 2026 PPT ERP · Manufacturing Operations</span><span>Enterprise Operations Platform</span></footer>
      </main>
    </div>
  );
}
