import { useState } from "react";
import { ChevronDown, ChevronUp, Pencil, Trash2 } from "lucide-react";

function relativeTime(date) {
  const seconds = Math.max(1, Math.floor((Date.now() - new Date(date).getTime()) / 1000));
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return days < 30 ? `${days}d ago` : new Date(date).toLocaleDateString();
}

const severityStyles = { Low: "bg-sky-100 text-sky-700", Medium: "bg-amber-100 text-amber-700", High: "bg-orange-100 text-orange-700", Critical: "bg-red-100 text-red-700" };

export default function BugCard({ bug, onEdit, onDelete, onStatusChange }) {
  const [expanded, setExpanded] = useState(false);
  const [updating, setUpdating] = useState(false);

  async function changeStatus(status) {
    setUpdating(true);
    try { await onStatusChange(bug._id, status); } finally { setUpdating(false); }
  }

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${severityStyles[bug.severity]}`}>{bug.severity}</span>
            <span className="text-xs text-slate-400">Updated {relativeTime(bug.updatedAt)}</span>
          </div>
          <h3 className="text-lg font-bold leading-snug text-slate-900">{bug.title}</h3>
        </div>
        <div className="flex shrink-0 gap-1">
          <button type="button" onClick={() => onEdit(bug)} aria-label={`Edit ${bug.title}`} className="rounded-lg p-2 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600"><Pencil size={17} /></button>
          <button type="button" onClick={() => onDelete(bug)} aria-label={`Delete ${bug.title}`} className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"><Trash2 size={17} /></button>
        </div>
      </div>
      <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{bug.description}</p>
      {bug.stepsToReproduce && (
        <div className="mt-3">
          <button type="button" onClick={() => setExpanded((value) => !value)} className="flex items-center gap-1 text-sm font-semibold text-indigo-600">
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />} Steps to reproduce
          </button>
          {expanded && <pre className="mt-2 whitespace-pre-wrap rounded-xl bg-slate-50 p-3 text-sm leading-6 text-slate-600">{bug.stepsToReproduce}</pre>}
        </div>
      )}
      {bug.tags?.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{bug.tags.map((tag) => <span key={tag} className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">#{tag}</span>)}</div>}
      <div className="mt-5 border-t border-slate-100 pt-4">
        <label className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">Status
          <select value={bug.status} disabled={updating} onChange={(event) => changeStatus(event.target.value)} className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold normal-case text-slate-700 outline-none focus:border-indigo-500">
            {["Open", "In Progress", "Resolved"].map((status) => <option key={status}>{status}</option>)}
          </select>
        </label>
      </div>
    </article>
  );
}
