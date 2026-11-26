import { ArrowUpRight } from "lucide-react";

export default function StatCard({ title, value, note, icon: Icon, tone = "blue" }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon size={20} /></div>
      <div className="stat-copy">
        <p>{title}</p>
        <strong>{value}</strong>
        <span>{note}</span>
      </div>
      <ArrowUpRight className="stat-arrow" size={17} />
    </article>
  );
}
