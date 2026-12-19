import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Plus, Pencil, Trash2, ExternalLink, BriefcaseBusiness } from "lucide-react";
import { applicationApi, readableError } from "../services/api";
import StatusBadge from "../components/StatusBadge";

export default function Applications() {
  const [items,setItems]=useState([]),[search,setSearch]=useState(""),[status,setStatus]=useState(""),[jobType,setJobType]=useState(""),[sort,setSort]=useState("newest"),[loading,setLoading]=useState(true),[error,setError]=useState(""),[notice,setNotice]=useState("");
  async function load() { setLoading(true); try { const r=await applicationApi.list({search,status,jobType,sort}); setItems(r.data.data); setError(""); } catch(e){setError(readableError(e));} finally{setLoading(false);} }
  useEffect(()=>{const timer=setTimeout(load,250);return()=>clearTimeout(timer);},[search,status,jobType,sort]);
  async function remove(id) { if(!window.confirm("Delete this application? This cannot be undone."))return; try{await applicationApi.remove(id);setNotice("Application deleted.");load();}catch(e){setError(readableError(e));} }
  return <div className="page">
    <div className="page-heading"><div><div className="eyebrow">YOUR OPPORTUNITIES</div><h1>My applications</h1><p>All your job applications, organized in one place.</p></div><Link className="btn btn-primary" to="/add"><Plus size={17}/> Add application</Link></div>
    {notice&&<div className="alert alert-success">{notice}<button onClick={()=>setNotice("")}>×</button></div>}
    <section className="panel">
      <div className="filters"><label className="search-box"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search company or job role..."/></label><select value={status} onChange={e=>setStatus(e.target.value)}><option value="">All statuses</option>{["Applied","Interview","Selected","Rejected","On Hold"].map(s=><option key={s}>{s}</option>)}</select><select value={jobType} onChange={e=>setJobType(e.target.value)}><option value="">All job types</option>{["Internship","Full-time","Part-time","Contract"].map(s=><option key={s}>{s}</option>)}</select><select value={sort} onChange={e=>setSort(e.target.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></div>
      {error&&<div className="alert alert-error">{error}<button className="text-button" onClick={load}>Retry</button></div>}
      {loading?<div className="loading">Loading applications...</div>:items.length?<div className="table-wrap"><table><thead><tr><th>COMPANY & ROLE</th><th>LOCATION</th><th>APPLIED DATE</th><th>STATUS</th><th>TYPE</th><th>ACTIONS</th></tr></thead><tbody>{items.map(a=><tr key={a._id}><td><strong>{a.companyName}</strong><small>{a.jobRole}</small></td><td>{a.location}</td><td>{new Date(a.appliedDate).toLocaleDateString()}</td><td><StatusBadge status={a.status}/></td><td>{a.jobType}</td><td><div className="row-actions"><Link title="Edit" to={`/edit/${a._id}`}><Pencil size={16}/></Link>{a.jobLink&&<a title="Open job posting" href={a.jobLink} target="_blank" rel="noreferrer"><ExternalLink size={16}/></a>}<button title="Delete" onClick={()=>remove(a._id)}><Trash2 size={16}/></button></div></td></tr>)}</tbody></table></div>:<div className="empty-state"><BriefcaseBusiness size={28}/><strong>No matching applications</strong><p>Try changing your search or add a new application.</p><Link className="btn btn-primary" to="/add">Add application</Link></div>}
      <div className="table-foot">{items.length} application{items.length===1?"":"s"} found</div>
    </section>
  </div>;
}
