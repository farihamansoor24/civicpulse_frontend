const CATEGORIES = ["All", "Road & Traffic", "Water & Power", "Sanitation", "Safety"];
const SEVERITIES = ["All", "High", "Medium", "Low"];

export default function FilterBar({
  selectedCategory,
  setSelectedCategory,
  selectedSeverity,
  setSelectedSeverity,
  onSeed,
  isAdmin,
}) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm mb-6 flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500 uppercase mr-1">Category:</span>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition ${
              selectedCategory === cat
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500 uppercase mr-1">Severity:</span>
        {SEVERITIES.map((sev) => (
          <button
            key={sev}
            onClick={() => setSelectedSeverity(sev)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition ${
              selectedSeverity === sev
                ? "bg-amber-500 text-slate-950 font-semibold"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {sev}
          </button>
        ))}
{/* 
        {isAdmin && (
          <button
            onClick={onSeed}
            className="ml-2 px-3 py-1 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100"
          >
            + Load Demo Data
          </button>
        )} */}
      </div>
    </div>
  );
}