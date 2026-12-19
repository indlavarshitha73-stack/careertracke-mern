import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, BarChart3, Bell, BriefcaseBusiness, CalendarDays,
  CheckCircle2, ClipboardList, Sparkles
} from "lucide-react";
import { authApi } from "../services/api";

const features = [
  {
    Icon: ClipboardList,
    title: "Keep every application in view",
    description: "Save the company, role, location, source, application date and job link. Search, filter and update each opportunity as it moves forward."
  },
  {
    Icon: CalendarDays,
    title: "Prepare for interviews",
    description: "Record interview dates, times, rounds, meeting links and notes alongside the application so preparation stays connected to the opportunity."
  },
  {
    Icon: Bell,
    title: "Remember the next step",
    description: "Set a follow-up date, see what is due or overdue on your dashboard, and mark reminders complete when you have followed up."
  },
  {
    Icon: BarChart3,
    title: "Understand your progress",
    description: "Review application trends, interview activity, response rates, active pipeline and status distribution from one clear dashboard."
  }
];

export default function Home() {
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("careertrack_token")) return;
    authApi.profile()
      .then(() => setSignedIn(true))
      .catch(error => {
        if (error.response?.status === 401) {
          localStorage.removeItem("careertrack_token");
          localStorage.removeItem("careertrack_user");
        }
      });
  }, []);

  return <main className="home-page">
    <header className="home-header">
      <Link className="home-brand" to="/" aria-label="CareerTrack home">
        <span><BriefcaseBusiness size={19}/></span>
        <strong>career<span>track</span></strong>
      </Link>
      <nav className="home-nav" aria-label="Main navigation">
        <a href="#features">Features</a>
        <a href="#how-it-works">How it works</a>
      </nav>
      <div className="home-header-actions">
        <Link className="home-signin" to={signedIn ? "/dashboard" : "/login"}>{signedIn ? "Dashboard" : "Sign in"}</Link>
        {!signedIn && <Link className="btn btn-primary home-nav-cta" to="/login">Get started <ArrowRight size={15}/></Link>}
      </div>
    </header>

    <section className="home-hero">
      <div className="home-hero-copy">
        <span className="home-eyebrow"><Sparkles size={14}/> YOUR CAREER, WITH A CLEAR NEXT STEP</span>
        <h1>Make every application count.</h1>
        <p className="home-lead">CareerTrack gives students and job seekers one calm, organized place to manage applications, prepare for interviews and remember every follow-up.</p>
        <div className="home-hero-actions">
          <Link className="btn btn-primary home-primary-cta" to={signedIn ? "/dashboard" : "/login"}>{signedIn ? "Open your dashboard" : "Start tracking your search"} <ArrowRight size={17}/></Link>
          {!signedIn && <Link className="home-secondary-cta" to="/login">I already have an account</Link>}
        </div>
        <div className="home-proof"><CheckCircle2 size={16}/> Track applications, interviews and follow-ups together.</div>
      </div>
      <div className="home-hero-visual">
        <div className="home-photo-frame">
          <img src="/images/careertrack-team.jpg" alt="A team working together on laptops around a table"/>
          <div className="home-photo-shade"/>
          <span className="home-photo-caption">Make room for your next opportunity.</span>
        </div>
        <div className="home-hero-note">
          <span className="home-note-icon"><BriefcaseBusiness size={17}/></span>
          <span><strong>Your search, in one place</strong><small>Applications · Interviews · Follow-ups</small></span>
        </div>
        <div className="home-hero-accent" aria-hidden="true"/>
      </div>
    </section>

    <section className="home-features" id="features">
      <div className="home-section-heading">
        <span className="home-eyebrow">A MORE ORGANIZED JOB SEARCH</span>
        <h2>Everything you need to keep moving forward.</h2>
        <p>Less time searching through notes. More time preparing for the opportunities that matter.</p>
      </div>
      <div className="home-feature-grid">
        {features.map(({ Icon, title, description }, index) => <article className="home-feature-card" key={title}>
          <span className={`home-feature-icon home-feature-icon-${index + 1}`}><Icon size={20}/></span>
          <h3>{title}</h3>
          <p>{description}</p>
        </article>)}
      </div>
    </section>

    <section className="home-workflow" id="how-it-works">
      <div className="home-workflow-image">
        <img src="/images/careertrack-interview.jpg" alt="Two colleagues having a focused career conversation"/>
        <div className="home-image-tag"><CalendarDays size={15}/> Plan the conversations ahead</div>
      </div>
      <div className="home-workflow-copy">
        <span className="home-eyebrow">FROM FIRST APPLICATION TO NEXT STEP</span>
        <h2>A simple workflow for a busy search.</h2>
        <p>Keep the details close at hand and see what deserves your attention next.</p>
        <ol className="home-steps">
          <li><span>01</span><div><strong>Add an opportunity</strong><small>Capture the role, company, status and source in a few fields.</small></div></li>
          <li><span>02</span><div><strong>Plan interviews and follow-ups</strong><small>Save dates, meeting details and notes with the application.</small></div></li>
          <li><span>03</span><div><strong>Review your progress</strong><small>Use dashboard trends and status summaries to stay focused.</small></div></li>
        </ol>
      </div>
    </section>

    <section className="home-bottom-cta">
      <div><span className="home-eyebrow">YOUR NEXT STEP STARTS HERE</span><h2>Build a job search you can feel good about.</h2><p>Bring your opportunities, plans and progress together with CareerTrack.</p></div>
      <Link className="btn home-bottom-button" to={signedIn ? "/dashboard" : "/login"}>{signedIn ? "Go to dashboard" : "Get started"} <ArrowRight size={16}/></Link>
    </section>

    <footer className="home-footer">
      <Link className="home-brand" to="/"><span><BriefcaseBusiness size={16}/></span><strong>career<span>track</span></strong></Link>
      <span>Built to keep your career moving.</span>
      <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Photography from Unsplash</a>
    </footer>
  </main>;
}
