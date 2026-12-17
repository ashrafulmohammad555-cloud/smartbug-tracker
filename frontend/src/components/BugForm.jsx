import { useEffect, useState } from "react";
import { X } from "lucide-react";

const emptyForm = { title: "", description: "", stepsToReproduce: "", severity: "Medium", status: "Open", tags: "" };

export default function BugForm({ bug, onClose, onSubmit }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (bug) {
      setForm({ ...bug, tags: Array.isArray(bug.tags) ? bug.tags.join(", ") : "" });
    } else setForm(emptyForm);
  }, [bug]);

  function update(field, value) { setForm((current) => ({ ...current, [field]: value })); }

  async function submit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (form.title.trim().length < 5) nextErrors.title = "Title must be at least 5 characters";
    if (!form.description.trim()) nextErrors.description = "Description is required";
    setErrors(nextErrors);
    setApiError("");
    if (Object.keys(nextErrors).length) return;
    setSaving(true);
    try {
      await onSubmit({
        title: form.title.trim(), description: form.description.trim(), stepsToReproduce: form.stepsToReproduce.trim(),
        severity: form.severity, status: form.status,
        tags: form.tags.split(",").map((tag) => tag.trim()).filter(Boolean)
      });
    } catch (error) {
      setApiError(error.response?.data?.errors ? Object.values(error.response.data.errors).join(" ") : error.response?.data?.message || "Unable to save bug");
    } finally { setSaving(false); }
  }

  const fieldClass = "mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500";
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div><p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">Issue details</p><h2 className="mt-1 text-xl font-bold text-slate-900">{bug ? "Edit Bug" : "Log a Bug"}</h2></div>
          <button type="button" onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={20} /></button>
        </div>
        <form onSubmit={submit} className="space-y-4 p-5">
          {apiError && <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{apiError}</div>}
          <label className="block text-sm font-semibold text-slate-700">Title
            <input value={form.title} onChange={(event) => update("title", event.target.value)} className={fieldClass} maxLength={120} placeholder="Brief summary of the issue" />
            {errors.title && <span className="mt-1 block text-xs font-normal text-red-600">{errors.title}</span>}
          </label>
          <label className="block text-sm font-semibold text-slate-700">Description
            <textarea value={form.description} onChange={(event) => update("description", event.target.value)} className={`${fieldClass} min-h-24 resize-y`} placeholder="What happened?" />
            {errors.description && <span className="mt-1 block text-xs font-normal text-red-600">{errors.description}</span>}
          </label>
          <label className="block text-sm font-semibold text-slate-700">Steps to reproduce
            <textarea value={form.stepsToReproduce} onChange={(event) => update("stepsToReproduce", event.target.value)} className={`${fieldClass} min-h-20 resize-y`} placeholder="1. Open..." />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-slate-700">Severity<select value={form.severity} onChange={(event) => update("severity", event.target.value)} className={fieldClass}>{["Low", "Medium", "High", "Critical"].map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="block text-sm font-semibold text-slate-700">Status<select value={form.status} onChange={(event) => update("status", event.target.value)} className={fieldClass}>{["Open", "In Progress", "Resolved"].map((item) => <option key={item}>{item}</option>)}</select></label>
          </div>
          <label className="block text-sm font-semibold text-slate-700">Tags
            <input value={form.tags} onChange={(event) => update("tags", event.target.value)} className={fieldClass} placeholder="ui, authentication, api" />
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700">Cancel</button>
            <button type="submit" disabled={saving} className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60">{saving ? "Saving..." : bug ? "Save Changes" : "Create Bug"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

