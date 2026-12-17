import { useCallback, useEffect, useState } from "react";
import { AlertCircle, Bug, CheckCircle2, LoaderCircle, X } from "lucide-react";
import StatsHeader from "./components/StatsHeader.jsx";
import FilterBar from "./components/FilterBar.jsx";
import BugForm from "./components/BugForm.jsx";
import BugCard from "./components/BugCard.jsx";
import { fetchBugs, createBug, updateBug, deleteBug } from "./api/bugApi.js";

export default function App() {
  const [bugs, setBugs] = useState([]);
  const [stats, setStats] = useState({});
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [severity, setSeverity] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingBug, setEditingBug] = useState(null);
  const [toast, setToast] = useState("");

  const loadBugs = useCallback(async (params) => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchBugs(params);
      setBugs(data.bugs);
      setStats(data.stats);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load bugs");
    } finally { setLoading(false); }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => loadBugs({ search, status, severity }), search ? 300 : 0);
    return () => clearTimeout(timer);
  }, [search, status, severity, loadBugs]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  function openCreate() { setEditingBug(null); setFormOpen(true); }
  function openEdit(bug) { setEditingBug(bug); setFormOpen(true); }

  async function submitBug(data) {
    if (editingBug) {
      await updateBug(editingBug._id, data);
      setToast("Bug updated successfully");
    } else {
      await createBug(data);
      setToast("Bug created successfully");
    }
    setFormOpen(false);
    await loadBugs({ search, status, severity });
  }

  async function handleStatusChange(id, nextStatus) {
    await updateBug(id, { status: nextStatus });
    setToast("Status updated successfully");
    await loadBugs({ search, status, severity });
  }

  async function handleDelete(bug) {
    if (!window.confirm(`Delete "${bug.title}"?`)) return;
    await deleteBug(bug._id);
    setToast("Bug deleted successfully");
    await loadBugs({ search, status, severity });
  }

  const filtersActive = search || status !== "All" || severity !== "All";

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-indigo-600 p-2.5 text-white shadow-sm"><Bug size={24} /></div>
          <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">Smart workspace</p><h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Bug & Issue Tracker</h1></div>
        </header>

        <StatsHeader stats={stats} />
        <div className="mt-5"><FilterBar search={search} status={status} severity={severity} onSearch={setSearch} onStatus={setStatus} onSeverity={setSeverity} onCreate={openCreate} /></div>

        {error && <div className="mt-5 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"><span className="flex items-center gap-2"><AlertCircle size={18} />{error}</span><div className="flex items-center gap-2"><button type="button" onClick={() => loadBugs({ search, status, severity })} className="font-semibold underline">Retry</button><button type="button" onClick={() => setError("")} aria-label="Dismiss error"><X size={17} /></button></div></div>}

        {loading ? (
          <div className="flex min-h-72 items-center justify-center"><LoaderCircle className="animate-spin text-indigo-600" size={34} /></div>
        ) : bugs.length ? (
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{bugs.map((bug) => <BugCard key={bug._id} bug={bug} onEdit={openEdit} onDelete={handleDelete} onStatusChange={handleStatusChange} />)}</div>
        ) : (
          <div className="mt-5 flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <div className="rounded-full bg-slate-100 p-3 text-slate-400">{filtersActive ? <AlertCircle size={26} /> : <Bug size={26} />}</div>
            <h2 className="mt-4 text-lg font-bold text-slate-900">{filtersActive ? "No matching bugs" : "No bugs logged yet"}</h2>
            <p className="mt-1 max-w-sm text-sm text-slate-500">{filtersActive ? "Try clearing a filter or changing your search." : "Create the first issue and start tracking it."}</p>
            {!filtersActive && <button type="button" onClick={openCreate} className="mt-4 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white">Log a Bug</button>}
          </div>
        )}
      </div>

      {toast && <div className="fixed bottom-5 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-xl"><CheckCircle2 size={18} className="text-emerald-400" />{toast}</div>}
      {formOpen && <BugForm bug={editingBug} onClose={() => setFormOpen(false)} onSubmit={submitBug} />}
    </main>
  );
}
