import { useState } from "react";
import { Save } from "lucide-react";

const empty = { companyName:"", jobRole:"", location:"", jobType:"Internship", salary:"", appliedDate:new Date().toISOString().slice(0,10), status:"Applied", jobLink:"", notes:"" };

export default function ApplicationForm({ initial = empty, onSubmit, submitLabel = "Save application", busy = false }) {
  const [form, setForm] = useState({ ...empty, ...initial, salary: initial.salary ?? "" });
  const [errors, setErrors] = useState({});
  const change = e => setForm(old => ({ ...old, [e.target.name]: e.target.value }));
  function validate() {
    const next = {};
    ["companyName","jobRole","location","appliedDate"].forEach(k => { if (!String(form[k] || "").trim()) next[k] = "This field is required."; });
    if (form.salary !== "" && Number(form.salary) < 0) next.salary = "Salary cannot be negative.";
    if (form.salary !== "" && !Number.isFinite(Number(form.salary))) next.salary = "Enter a valid number.";
    if (form.jobLink && !/^https?:\/\//i.test(form.jobLink)) next.jobLink = "URL must begin with http:// or https://.";
    setErrors(next); return Object.keys(next).length === 0;
  }
  async function submit(e) {
    e.preventDefault();
    if (!validate()) return;
    await onSubmit({ ...form, salary: form.salary === "" ? null : Number(form.salary) });
  }
  const field = (name, label, type="text", placeholder="") => <label className="field"><span>{label} *</span><input name={name} type={type} value={form[name] || ""} onChange={change} placeholder={placeholder}/>{errors[name] && <small className="field-error">{errors[name]}</small>}</label>;
  return <form className="form-card" onSubmit={submit} noValidate>
    <div className="form-grid">
      {field("companyName","Company name","text","e.g. Infosys")}
      {field("jobRole","Job role","text","e.g. Software Developer Intern")}
      {field("location","Location","text","e.g. Hyderabad")}
      <label className="field"><span>Job type *</span><select name="jobType" value={form.jobType} onChange={change}>{["Internship","Full-time","Part-time","Contract"].map(x=><option key={x}>{x}</option>)}</select></label>
      <label className="field"><span>Salary / stipend (₹)</span><input name="salary" type="number" min="0" value={form.salary} onChange={change} placeholder="e.g. 15000"/>{errors.salary && <small className="field-error">{errors.salary}</small>}</label>
      {field("appliedDate","Applied date","date")}
      <label className="field"><span>Application status *</span><select name="status" value={form.status} onChange={change}>{["Applied","Interview","Selected","Rejected","On Hold"].map(x=><option key={x}>{x}</option>)}</select></label>
      <label className="field"><span>Job posting URL</span><input name="jobLink" value={form.jobLink} onChange={change} placeholder="https://..."/>{errors.jobLink && <small className="field-error">{errors.jobLink}</small>}</label>
      <label className="field field-wide"><span>Notes</span><textarea name="notes" rows="4" maxLength="1000" value={form.notes} onChange={change} placeholder="Add interview dates, follow-up reminders or other notes..."/></label>
    </div>
    <div className="form-actions"><span className="muted">Fields marked * are required.</span><button className="btn btn-primary" disabled={busy}><Save size={16}/>{busy ? "Saving..." : submitLabel}</button></div>
  </form>;
}
