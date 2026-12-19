import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BriefcaseBusiness, CalendarDays, CircleCheck, Clock3, Plus, XCircle } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { applicationApi, readableError } from "../services/api";
import StatusBadge from "../components/StatusBadge";

const palette = ["#6c8cff","#f5b94c","#35b88a","#f07878","#9a83d8"];
export default function Dashboard() {
  const [stats,setStats] = useState(null), [recent,setRecent] = useState([]), [error,setError] = useState(""), [loading,setLoading] = useState(true);
  async function load() {
    try { setError(""); const [s,a] = await Promise.all([applicationApi.stats(),applicationApi.list({sort:"newest"})]); setStats(s.data.data); setRecent(a.data.data.slice(0,5)); }
    catch(e) { setError(readableError(e)); } finally { setLoading(false); }
  }
  useEffect(()=>{load();},[]);
  const cards = stats ? [
    ["Total applications",stats.total,BriefcaseBusiness,"#e9efff"],
    ["Interviews",stats.byStatus.Interview,CalendarDays,"#fff3dc"],
    ["Selected",stats.byStatus.Selected,CircleCheck,"#e4f7ee"],
    ["Rejected",stats.byStatus.Rejected,XCircle,"#ffebeb"]
  ] : [];
  const chartData = stats ? Object.entries(stats.byStatus).filter(([,v])=>v>0).map(([name,value])=>({name,value})) : [];
  return <div className="page">
    <div className="page-heading"><div><div className="eyebrow">OVERVIEW</div><h1>Your career at a glance</h1><p>Keep track of every opportunity and make progress with confidence.</p></div><Link className="btn btn-primary" to="/add"><Plus size={17}/> Add application</Link></div>
    {error && <div className="alert alert-error">{error} <button className="text-button" onClick={load}>Retry</button></div>}
    {loading ? <div className="loading">Loading your dashboard...</div> : <>
      <div className="stats-grid">{cards.map(([label,value,Icon,bg])=><div className="stat-card" key={label}><div className="stat-top"><span>{label}</span><span className="stat-icon" style={{background:bg}}><Icon size={19}/></span></div><strong>{value}</strong><small>Updated from your applications</small></div>)}</div>
      <div className="dashboard-grid">
        <section className="panel"><div className="panel-heading"><div><h2>Application progress</h2><p>How your opportunities are moving</p></div></div>
          {chartData.length ? <div className="chart-wrap"><ResponsiveContainer width="100%" height={220}><PieChart><Pie data={chartData} dataKey="value" nameKey="name" innerRadius={58} outerRadius={86} paddingAngle={4}>{chartData.map((entry,i)=><Cell key={entry.name} fill={palette[i%palette.length]}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer><div className="legend">{chartData.map((x,i)=><span key={x.name}><i style={{background:palette[i%palette.length]}}/>{x.name} <b>{x.value}</b></span>)}</div></div> : <div className="empty-chart">Your status chart will appear after you add applications.</div>}
        </section>
        <section className="panel quick-panel"><div className="panel-heading"><div><h2>Quick insight</h2><p>Your next step</p></div></div><div className="insight-number">{stats?.byStatus.Interview || 0}</div><strong>interviews in progress</strong><p className="muted">Keep your notes updated and prepare for each opportunity.</p><Link to="/applications" className="inline-link">Review applications <ArrowUpRight size={15}/></Link></section>
      </div>
      <section className="panel recent-panel"><div className="panel-heading"><div><h2>Recent applications</h2><p>Your latest career opportunities</p></div><Link className="inline-link" to="/applications">View all <ArrowUpRight size={15}/></Link></div>
        {recent.length ? <div className="table-wrap"><table><thead><tr><th>COMPANY & ROLE</th><th>APPLIED DATE</th><th>STATUS</th><th>TYPE</th></tr></thead><tbody>{recent.map(a=><tr key={a._id}><td><strong>{a.companyName}</strong><small>{a.jobRole}</small></td><td>{new Date(a.appliedDate).toLocaleDateString()}</td><td><StatusBadge status={a.status}/></td><td>{a.jobType}</td></tr>)}</tbody></table></div> : <div className="empty-state"><BriefcaseBusiness size={28}/><strong>No applications yet</strong><p>Add your first application to start tracking your progress.</p><Link className="btn btn-primary" to="/add">Add your first application</Link></div>}
      </section>
    </>}
  </div>;
}
