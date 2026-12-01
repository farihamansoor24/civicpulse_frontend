export default function StatsBar({ issues }) {
  const total = issues.length;
  const open = issues.filter((i) => i.status === "Open").length;
  const inProgress = issues.filter((i) => i.status === "In Progress").length;
  const resolved = issues.filter((i) => i.status === "Resolved").length;

  const stats = [
    { label: "Total Reported", value: total, color: "border-slate-400 text-slate-800 hover:border-slate-600" },
    { label: "Open Issues", value: open, color: "border-red-500 text-red-600 hover:border-red-600" },
    { label: "In Progress", value: inProgress, color: "border-amber-500 text-amber-600 hover:border-amber-600" },
    { label: "Resolved", value: resolved, color: "border-emerald-500 text-emerald-600 hover:border-emerald-600" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-6">
      {stats.map((s) => (
        <div
          key={s.label}
          className={`gsap-fade-up group bg-white p-4 rounded-xl shadow-sm hover:shadow-md border-l-4 transition-all duration-200 hover:-translate-y-1 cursor-default ${s.color}`}
        >
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{s.label}</p>
          <p className="text-2xl font-bold mt-1 transition-transform duration-200 group-hover:translate-x-0.5">
            {s.value}
          </p>
        </div>
      ))}
    </div>
  );
}