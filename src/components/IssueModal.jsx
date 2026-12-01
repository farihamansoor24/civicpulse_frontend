import { useEffect, useState } from "react";
import { X } from "lucide-react";

const INITIAL_FORM = {
  title: "",
  category: "Road & Traffic",
  severity: "Medium",
  location: "",
};

export default function IssueModal({ isOpen, onClose, onSubmit, editingIssue }) {
  const [form, setForm] = useState(INITIAL_FORM);

  useEffect(() => {
    if (editingIssue) {
      setForm({
        title: editingIssue.title || "",
        category: editingIssue.category || "Road & Traffic",
        severity: editingIssue.severity || "Medium",
        location: editingIssue.location || "",
      });
    } else {
      setForm(INITIAL_FORM);
    }
  }, [editingIssue, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.location.trim()) return;
    onSubmit(form, editingIssue?._id);
    setForm(INITIAL_FORM);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-950/60 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900">
            {editingIssue ? "Update Your Issue" : "Report Civic Issue"}
          </h2>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Issue Title</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              >
                <option>Road & Traffic</option>
                <option>Water & Power</option>
                <option>Sanitation</option>
                <option>Safety</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Severity</label>
              <select
                value={form.severity}
                onChange={(e) => setForm({ ...form, severity: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Location / Area</label>
            <input
              type="text"
              required
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 rounded-lg text-sm transition"
          >
            {editingIssue ? "Save Changes" : "Submit Report"}
          </button>
        </form>
      </div>
    </div>
  );
}