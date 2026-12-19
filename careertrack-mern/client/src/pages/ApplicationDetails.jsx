import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink, MapPin, Pencil, WalletCards } from "lucide-react";
import { applicationApi, readableError } from "../services/api";
import StatusBadge from "../components/StatusBadge";

export default function ApplicationDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    applicationApi.get(id).then(response => setItem(response.data.data)).catch(exception => setError(readableError(exception)));
  }, [id]);

  async function updateStatus(status) {
    setBusy(true);
    setError("");
    try {
      const response = await applicationApi.update(id, { status });
      setItem(response.data.data);
    } catch (exception) {
      setError(readableError(exception));
    } finally {
      setBusy(false);
    }
  }

  if (!item) return <div className="page narrow-page">{error ? <div className="alert alert-error">{error}</div> : <div className="loading">Loading application details...</div>}</div>;

  return <div className="page narrow-page">
    <Link className="back-link" to="/applications"><ArrowLeft size={16}/> Back to applications</Link>
    {error && <div className="alert alert-error">{error}</div>}
    <div className="page-heading details-heading">
      <div><div className="eyebrow">APPLICATION DETAILS</div><h1>{item.companyName}</h1><p>{item.jobRole}</p></div>
      <Link className="btn btn-primary" to={`/edit/${item._id}`}><Pencil size={16}/> Edit application</Link>
    </div>
    <section className="details-card">
      <div className="details-status"><div><span>Status</span><StatusBadge status={item.status}/></div><select value={item.status} onChange={event => updateStatus(event.target.value)} disabled={busy}><option>Applied</option><option>Interview</option><option>Selected</option><option>Rejected</option><option>On Hold</option></select></div>
      <div className="details-grid">
        <div><MapPin size={17}/><span>Location</span><strong>{item.location}</strong></div>
        <div><WalletCards size={17}/><span>Salary / stipend</span><strong>{item.salary != null ? `₹${Number(item.salary).toLocaleString("en-IN")}` : "Not specified"}</strong></div>
        <div><span>Job type</span><strong>{item.jobType}</strong></div>
        <div><span>Applied date</span><strong>{new Date(item.appliedDate).toLocaleDateString()}</strong></div>
        <div><span>Experience</span><strong>{item.experience || "Fresher"}</strong></div>
        <div><span>Resume</span><strong>{item.resumeName || "No resume attached"}</strong></div>
      </div>
      <div className="details-section"><span>Concerns</span><p>{item.concern || "No concerns added."}</p></div>
      <div className="details-section"><span>Interview</span><p>{item.interviewDate ? `${new Date(item.interviewDate).toLocaleDateString()}${item.interviewTime ? ` at ${item.interviewTime}` : ""} • ${item.interviewRound || "Interview"} • ${item.interviewMode || "Mode not set"}` : "No interview scheduled."}{item.interviewLocation ? ` • ${item.interviewLocation}` : ""}{item.interviewLink ? ` • ${item.interviewLink}` : ""}</p>{item.interviewNotes && <p>{item.interviewNotes}</p>}</div>
      <div className="details-section"><span>Follow-up reminder</span><p>{item.followUpDate ? `${new Date(item.followUpDate).toLocaleDateString()}${item.reminderCompleted ? " • Completed" : " • Pending"}` : "No follow-up date set."}</p></div>
      <div className="details-section"><span>Notes</span><p>{item.notes || "No notes added for this application."}</p></div>
      {item.jobLink && <a className="inline-link details-link" href={item.jobLink} target="_blank" rel="noreferrer">Open job posting <ExternalLink size={15}/></a>}
    </section>
  </div>;
}
