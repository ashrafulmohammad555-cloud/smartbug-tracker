import { AlertTriangle, CircleDot, Layers3, CheckCircle2, Flame } from "lucide-react";

const cards = [
  ["Total", "total", Layers3, "bg-slate-100 text-slate-700"],
  ["Open", "open", CircleDot, "bg-blue-100 text-blue-700"],
  ["In Progress", "inProgress", Flame, "bg-amber-100 text-amber-700"],
  ["Resolved", "resolved", CheckCircle2, "bg-emerald-100 text-emerald-700"],
  ["Critical", "critical", AlertTriangle, "bg-red-100 text-red-700"]
];

export default function StatsHeader({ stats }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
      {cards.map(([label, key, Icon, color]) => (
        <div key={key} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
            <span className={`rounded-lg p-2 ${color}`}><Icon size={17} /></span>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900">{stats?.[key] ?? 0}</p>
        </div>
      ))}
    </div>
  );
}
