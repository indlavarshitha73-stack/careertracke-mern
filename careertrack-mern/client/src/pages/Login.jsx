import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { BriefcaseBusiness, Eye, EyeOff, LockKeyhole, Mail, UserRound } from "lucide-react";
import { authApi, readableError } from "../services/api";

export default function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [registerMode,setRegisterMode] = useState(searchParams.get("mode") === "register");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function change(event) {
    setForm(previous => ({ ...previous, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    if (registerMode && !form.name.trim()) {
      setError("Name is required.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setBusy(true);
    try {
      const response = registerMode
        ? await authApi.register(form)
        : await authApi.login(form);
      localStorage.setItem("careertrack_token", response.data.token);
      localStorage.setItem("careertrack_user", JSON.stringify(response.data.data));
      const user = response.data.data;
      const hasProfile = user.phone && user.college && user.graduationDate;
      navigate(hasProfile ? "/dashboard" : "/profile", { replace: true });
    } catch (exception) {
      setError(readableError(exception));
    } finally {
      setBusy(false);
    }
  }

  return <main className="login-page">
    <section className="login-story">
      <Link className="login-brand" to="/"><span><BriefcaseBusiness size={22}/></span><b>careertrack</b></Link>
      <div className="login-story-copy">
        <span className="login-kicker">YOUR CAREER WORKSPACE</span>
        <h1>Every application.<br/>Every opportunity.</h1>
        <p>Stay focused on your next career move with one organized place for applications, interviews and offers.</p>
      </div>
      <div className="login-orbit" aria-hidden="true"><span/><span/><span/></div>
    </section>
    <section className="login-panel">
      <form className="login-card" onSubmit={submit} noValidate>
        <div className="login-mobile-brand"><BriefcaseBusiness size={20}/> careertrack</div>
        <span className="login-welcome">{registerMode ? "CREATE YOUR ACCOUNT" : "WELCOME BACK"}</span>
        <h2>{registerMode ? "Register for CareerTrack" : "Sign in to your account"}</h2>
        <p className="login-subtitle">{registerMode ? "Create a workspace for your career journey." : "Continue managing your career opportunities."}</p>
        {error && <div className="alert alert-error">{error}</div>}
        {registerMode && <label className="login-field"><span>Full name</span><div><UserRound size={17}/><input name="name" value={form.name} onChange={change} placeholder="Enter your name"/></div></label>}
        <label className="login-field"><span>Email address</span><div><Mail size={17}/><input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com"/></div></label>
        <label className="login-field"><span>Password</span><div><LockKeyhole size={17}/><input name="password" type={showPassword ? "text" : "password"} value={form.password} onChange={change} placeholder="Enter at least 6 characters"/><button type="button" onClick={() => setShowPassword(value => !value)} aria-label="Toggle password visibility">{showPassword ? <EyeOff size={17}/> : <Eye size={17}/>}</button></div></label>
        <button className="login-submit" disabled={busy}>{busy ? (registerMode ? "Creating account..." : "Signing in...") : (registerMode ? "Create account" : "Sign in")}<span>→</span></button>
        <button type="button" className="login-toggle" onClick={() => { setRegisterMode(value => !value); setError(""); }}>{registerMode ? "Already have an account? Sign in" : "New to CareerTrack? Create an account"}</button>
      </form>
    </section>
  </main>;
}
