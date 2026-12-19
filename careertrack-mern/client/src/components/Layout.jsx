import { NavLink, Outlet } from "react-router-dom";
import { BriefcaseBusiness, LayoutDashboard, ListChecks, Plus, Sparkles } from "lucide-react";

export default function Layout() {
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-icon"><BriefcaseBusiness size={21}/></span><span>career<span className="brand-accent">track</span></span></div>
      <div className="side-label">WORKSPACE</div>
      <nav>
        <NavLink to="/dashboard"><LayoutDashboard size={18}/> Dashboard</NavLink>
        <NavLink to="/applications"><ListChecks size={18}/> My applications</NavLink>
        <NavLink to="/add"><Plus size={18}/> Add application</NavLink>
      </nav>
      <div className="sidebar-bottom"><div className="tip-icon"><Sparkles size={17}/></div><strong>Small steps, big moves.</strong><p>Keep your career journey organized, one application at a time.</p></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div><span className="topbar-eyebrow">YOUR CAREER WORKSPACE</span><strong>Make your next move count.</strong></div><div className="avatar">V</div></header>
      <div className="page-content"><Outlet/></div>
      <footer>CareerTrack <span>•</span> Built to keep your career moving</footer>
    </main>
  </div>;
}
