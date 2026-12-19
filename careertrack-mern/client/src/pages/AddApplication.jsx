import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ApplicationForm from "../components/ApplicationForm";
import { applicationApi, readableError } from "../services/api";
export default function AddApplication() {
  const [error,setError]=useState(""),[busy,setBusy]=useState(false),navigate=useNavigate();
  async function submit(data){setBusy(true);setError("");try{await applicationApi.create(data);navigate("/applications",{state:{notice:"Application added successfully."}});}catch(e){setError(readableError(e));}finally{setBusy(false);}}
  return <div className="page narrow-page"><Link className="back-link" to="/applications"><ArrowLeft size={16}/> Back to applications</Link><div className="page-heading"><div><div className="eyebrow">NEW OPPORTUNITY</div><h1>Add an application</h1><p>Save the details so you can keep your job search organized.</p></div></div>{error&&<div className="alert alert-error">{error}</div>}<ApplicationForm onSubmit={submit} busy={busy}/></div>;
}
