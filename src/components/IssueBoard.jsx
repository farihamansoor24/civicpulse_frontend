import IssueCard from "./IssueCard";

const COLUMNS = [
  { title: "Open", accent: "border-t-red-500" },
  { title: "In Progress", accent: "border-t-amber-500" },
  { title: "Resolved", accent: "border-t-emerald-500" },
];

export default function IssueBoard({ issues, user, onUpvote, onStatusChange, onDelete , onEdit}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {COLUMNS.map((col) => {
        const colIssues = issues.filter((i) => i.status === col.title);
        return (
          <div
            key={col.title}
            className={`bg-slate-100/80 rounded-xl p-4 border-t-4 ${col.accent} min-h-[380px]`}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-slate-800 text-sm uppercase tracking-wide">
                {col.title}
              </h2>
              <span className="bg-white text-slate-700 text-xs font-bold px-2.5 py-0.5 rounded-full shadow-sm">
                {colIssues.length}
              </span>
            </div>

            <div className="space-y-3">
              {colIssues.length === 0 ? (
                <p className="text-center text-xs text-slate-400 py-10 border border-dashed border-slate-300 rounded-lg">
                  No issues in {col.title}
                </p>
              ) : (
                colIssues.map((issue) => (
                  <IssueCard
    key={issue._id}
    issue={issue}
    user={user}
    onUpvote={onUpvote}
    onStatusChange={onStatusChange}
    onDelete={onDelete}
    onEdit={onEdit}
  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}