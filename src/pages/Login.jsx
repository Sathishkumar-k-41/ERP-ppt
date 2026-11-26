import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, Factory, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { roles } from "../data/mockData";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@ppt-erp.local");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Admin");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  if (user) return <Navigate to="/" replace />;

  const submit = e => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) { setError("Enter your email and password to continue."); return; }
    // FRONTEND DEMO ONLY: replace with backend authentication before production.
    login({ email: email.trim(), role });
    navigate("/");
  };

  return (
    <div className="login-page">
      <div className="login-visual">
        <div className="login-visual-overlay"/>
        <div className="login-brand"><div className="brand-mark">P</div><div><strong>PPT ERP</strong><span>MANUFACTURING SUITE</span></div></div>
        <div className="visual-copy"><span className="eyebrow"><i/> MANUFACTURING OPERATIONS PLATFORM</span><h1>One connected view.<br/><em>Every operation.</em></h1><p>Bring production, people, inventory and quality together in one reliable workspace.</p>
          <div className="visual-metrics"><div><strong>10</strong><span>Access roles</span></div><div><strong>360°</strong><span>Operations view</span></div><div><strong>01</strong><span>Connected plant</span></div></div>
        </div>
        <div className="visual-footer"><span><Factory size={16}/> HMC / VMC Manufacturing</span><span>Secure operations workspace</span></div>
      </div>
      <div className="login-panel">
        <div className="login-mobile-brand"><div className="brand-mark">P</div><strong>PPT ERP</strong></div>
        <div className="login-form-wrap">
          <div className="login-heading"><span className="eyebrow">WELCOME BACK</span><h2>Sign in to your workspace</h2><p>Enter your account details to access the ERP system.</p></div>
          <form onSubmit={submit} className="login-form">
            <label className="field-label">Work email</label>
            <div className="input-wrap"><Mail size={18}/><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@company.com" required/></div>
            <label className="field-label">Password</label>
            <div className="input-wrap"><LockKeyhole size={18}/><input type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" required/><button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17}/> : <Eye size={17}/>}</button></div>
            <label className="field-label">Demo role selector</label>
            <select className="role-select" value={role} onChange={e => setRole(e.target.value)}>{roles.map(r => <option key={r}>{r}</option>)}</select>
            {error && <p className="form-error">{error}</p>}
            <button className="primary-button login-submit" type="submit">Sign in <ArrowRight size={18}/></button>
          </form>
          <div className="demo-note"><ShieldCheck size={17}/><span><strong>Frontend demonstration</strong><br/>Role selection is for UI testing only. Real account verification will be connected to the Node.js API.</span></div>
        </div>
        <div className="login-copyright">© 2026 PPT ERP. All rights reserved.</div>
      </div>
    </div>
  );
}
