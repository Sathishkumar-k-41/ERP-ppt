import { Activity, ArrowRight, Boxes, ClipboardCheck, Clock3, Factory, PackageCheck, Users, Wrench } from "lucide-react";
import StatCard from "../components/StatCard";
import { attendance, employees, productionJobs, stockItems } from "../data/mockData";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const present = attendance.filter(a => a.status === "Present").length;
  const lowStock = stockItems.filter(s => s.available <= s.minimum).length;
  return (
    <div className="page-stack">
      <div className="page-heading"><div><span className="eyebrow">THURSDAY, 26 NOVEMBER 2026</span><h1>Good morning, {user?.name?.split(" ")[0] || "there"}</h1><p>Here is what's happening across your manufacturing operations today.</p></div><div className="heading-actions"><button className="secondary-button"><Activity size={16}/> Live overview</button><button className="primary-button"><ArrowRight size={16}/> Create report</button></div></div>
      <div className="stat-grid">
        <StatCard title="Total employees" value="48" note="Across 6 departments" icon={Users} tone="blue"/>
        <StatCard title="Present today" value={`${present + 39}/48`} note="Attendance overview" icon={Clock3} tone="green"/>
        <StatCard title="Active production jobs" value="12" note="4 require attention" icon={Factory} tone="purple"/>
        <StatCard title="Low stock alerts" value={String(lowStock + 2)} note="Review material levels" icon={Boxes} tone="orange"/>
      </div>
      <div className="dashboard-grid">
        <section className="panel production-panel"><div className="panel-heading"><div><h3>Production overview</h3><p>Current work orders and completion</p></div><button className="text-button">View all <ArrowRight size={15}/></button></div>
          <div className="table-wrap"><table><thead><tr><th>JOB ID</th><th>PRODUCT</th><th>PROCESS</th><th>PROGRESS</th><th>PRIORITY</th></tr></thead><tbody>{productionJobs.map(j=><tr key={j.id}><td className="id-cell">{j.id}</td><td><strong>{j.product}</strong><small>{j.axis}</small></td><td>{j.stage}</td><td><div className="progress-cell"><div className="progress-track"><i style={{width:`${j.completed/j.target*100}%`}}/></div><small>{j.completed}/{j.target}</small></div></td><td><span className={`status-pill ${j.priority==="High"?"warning":"neutral"}`}>{j.priority}</span></td></tr>)}</tbody></table></div>
        </section>
        <section className="panel stock-panel"><div className="panel-heading"><div><h3>Store stock summary</h3><p>Available raw materials</p></div><Boxes size={19} className="muted-icon"/></div>
          <div className="stock-list">{stockItems.map(s=><div className="stock-item" key={s.code}><div className="stock-symbol"><Wrench size={17}/></div><div className="stock-detail"><strong>{s.name}</strong><span>{s.grade} · {s.thickness}</span></div><div className="stock-amount"><strong>{s.available}</strong><span>{s.unit}</span></div></div>)}</div>
          <div className="stock-footer"><span><i className="legend-dot green-dot"/> Healthy stock</span><span><i className="legend-dot orange-dot"/> Below minimum</span></div>
        </section>
      </div>
      <div className="dashboard-grid lower-grid">
        <section className="panel"><div className="panel-heading"><div><h3>Today's attendance</h3><p>Employee check-in summary</p></div><Clock3 size={19} className="muted-icon"/></div><div className="attendance-summary"><div><strong>42</strong><span>Present</span></div><div><strong>3</strong><span>Late</span></div><div><strong>3</strong><span>Absent</span></div></div><div className="panel-footnote">Fingerprint device sync: <b className="text-success">Demo data · Not connected</b></div></section>
        <section className="panel"><div className="panel-heading"><div><h3>Quick operations</h3><p>Frequently used workflows</p></div><PackageCheck size={19} className="muted-icon"/></div><div className="quick-actions"><button><Boxes size={18}/> Issue material <ArrowRight size={15}/></button><button><ClipboardCheck size={18}/> Record inspection <ArrowRight size={15}/></button><button><Factory size={18}/> Update production <ArrowRight size={15}/></button></div></section>
      </div>
      <p className="demo-disclaimer">Sample dashboard figures are demonstration data. Live company data will come from the backend after API integration.</p>
    </div>
  );
}
