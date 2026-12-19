import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GraduationCap, LockKeyhole, Mail, Phone, Save, School, UserRound } from "lucide-react";
import { authApi, readableError } from "../services/api";

export default function Profile() {
  const navigate = useNavigate();
  const account = JSON.parse(localStorage.getItem("careertrack_user") || "{}");
  const saved = JSON.parse(localStorage.getItem("careertrack_profile") || "{}");
  const [form, setForm] = useState({
    name: saved.name || account.name || "",
    email: saved.email || account.email || "",
    college: saved.college || account.college || "",
    graduationDate: saved.graduationDate || account.graduationDate?.slice(0, 10) || "",
    phone: saved.phone || account.phone || "",
    image: saved.image || account.image || "",
    password: ""
  });
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");

  function change(event) {
    setForm(previous => ({ ...previous, [event.target.name]: event.target.value }));
  }

  function changeImage(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrors(previous => ({ ...previous, image: "Select a valid image file." }));
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setErrors(previous => ({ ...previous, image: "Image must be smaller than 2 MB." }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm(previous => ({ ...previous, image: reader.result }));
      setErrors(previous => ({ ...previous, image: "" }));
    };
    reader.readAsDataURL(file);
  }

  async function submit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "Enter a valid email address.";
    if (!form.college.trim()) nextErrors.college = "College or institution is required.";
    if (!form.graduationDate) nextErrors.graduationDate = "Graduation date is required.";
    if (!/^[0-9+\-\s()]{7,20}$/.test(form.phone)) nextErrors.phone = "Enter a valid phone number.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const payload = { ...form };
    delete payload.password;
    try {
      if (form.password) payload.password = form.password;
      const response = await authApi.updateProfile(payload);
      localStorage.setItem("careertrack_profile", JSON.stringify(response.data.data));
      localStorage.setItem("careertrack_user", JSON.stringify(response.data.data));
      navigate("/dashboard", { replace: true });
    } catch (exception) {
      setErrors({ submit: readableError(exception) });
    }
  }

  const phonePlaceholder = "+91 9876543210";
  return <div className="page narrow-page">
    <div className="page-heading"><div><div className="eyebrow">PERSONAL INFORMATION</div><h1>My profile</h1><p>Keep your career and education details up to date.</p></div></div>
    {notice && <div className="alert alert-success">{notice}<button onClick={() => setNotice("")}>×</button></div>}
    <form className="profile-card" onSubmit={submit} noValidate>
      <div className="profile-summary">
        {form.image
          ? <img className="profile-large-avatar profile-photo" src={form.image} alt="Profile"/>
          : <div className="profile-large-avatar">{form.name?.charAt(0)?.toUpperCase() || "U"}</div>}
        <div><strong>{form.name || "Your name"}</strong><span>{form.email || "Your email"}</span></div>
        <label className="profile-image-upload">
          <input type="file" accept="image/*" onChange={changeImage}/>
          {form.image ? "Change photo" : "Upload photo"}
        </label>
      </div>
      {errors.image && <small className="field-error profile-image-error">{errors.image}</small>}
      <div className="profile-grid">
        <label className="field"><span>Username *</span><div className="profile-input"><UserRound size={17}/><input name="name" value={form.name} onChange={change} placeholder="Enter your username"/></div>{errors.name && <small className="field-error">{errors.name}</small>}</label>
        <label className="field"><span>Email address *</span><div className="profile-input"><Mail size={17}/><input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com"/></div>{errors.email && <small className="field-error">{errors.email}</small>}</label>
        <label className="field"><span>College / institution *</span><div className="profile-input"><School size={17}/><input name="college" value={form.college} onChange={change} placeholder="Enter college or institution"/></div>{errors.college && <small className="field-error">{errors.college}</small>}</label>
        <label className="field"><span>Graduation date *</span><div className="profile-input"><GraduationCap size={17}/><input name="graduationDate" type="date" value={form.graduationDate} onChange={change}/></div>{errors.graduationDate && <small className="field-error">{errors.graduationDate}</small>}</label>
        <label className="field field-wide"><span>Phone number *</span><div className="profile-input"><Phone size={17}/><input name="phone" type="tel" value={form.phone} onChange={change} placeholder={phonePlaceholder}/></div>{errors.phone && <small className="field-error">{errors.phone}</small>}</label>
        <label className="field field-wide"><span>New password (optional)</span><div className="profile-input"><LockKeyhole size={17}/><input name="password" type="password" value={form.password} onChange={change} placeholder="Leave blank to keep your current password"/></div>{errors.submit && <small className="field-error">{errors.submit}</small>}</label>
      </div>
      <div className="form-actions"><span className="muted">All profile fields marked * are required.</span><button className="btn btn-primary" type="submit"><Save size={16}/> Save profile</button></div>
    </form>
  </div>;
}
