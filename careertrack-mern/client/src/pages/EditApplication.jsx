import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ApplicationForm from "../components/ApplicationForm";
import { applicationApi, readableError } from "../services/api";
export default function EditApplication() {
  const {id}=useParams(),navigate=useNavigate(),[item,setItem]=useState(null),[error,setError]=useState(""),[busy,setBusy]=useState(false);
  useEffect(()=>{applicationApi.get(id).then(r=>setItem(r.data.data)).catch(e=>setError(readableError(e)));},[id]);
  async function submit(data){setBusy(true);setError("");try{await applicationApi.update(id,data);navigate("/applications");}catch(e){setError(readableError(e));}finally{setBusy(false);}}
  return <div className="page narrow-page"><Link className="back-link" to="/applications"><ArrowLeft size={16}/> Back to applications</Link><div className="page-heading"><div><div className="eyebrow">UPDATE OPPORTUNITY</div><h1>Edit application</h1><p>Update the details and keep your progress current.</p></div></div>{error&&<div className="alert alert-error">{error}</div>}{item?<ApplicationForm initial={{...item,appliedDate:new Date(item.appliedDate).toISOString().slice(0,10)}} onSubmit={submit} submitLabel="Save changes" busy={busy}/>:!error&&<div className="loading">Loading application...</div>}</div>;
}
