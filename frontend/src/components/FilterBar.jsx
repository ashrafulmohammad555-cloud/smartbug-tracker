import { Search, Plus } from "lucide-react";

export default function FilterBar({ search, status, severity, onSearch, onStatus, onSeverity, onCreate }) {
  const selectClass = "rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 outline-none focus:border-indigo-500";
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm lg:flex-row lg:items-center">
      <label className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input value={search} onChange={(event) => onSearch(event.target.value)} placeholder="Search bugs, descriptions, or tags..." className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-indigo-500" />
      </label>
      <div className="flex flex-wrap gap-2">
        <select value={status} onChange={(event) => onStatus(event.target.value)} className={selectClass} aria-label="Filter by status">
          {["All", "Open", "In Progress", "Resolved"].map((item) => <option key={item}>{item}</option>)}
        </select>
        <select value={severity} onChange={(event) => onSeverity(event.target.value)} className={selectClass} aria-label="Filter by severity">
          {["All", "Low", "Medium", "High", "Critical"].map((item) => <option key={item}>{item}</option>)}
        </select>
        <button type="button" onClick={onCreate} className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700">
          <Plus size={18} /> Log Bug
        </button>
      </div>
    </div>
  );
}
