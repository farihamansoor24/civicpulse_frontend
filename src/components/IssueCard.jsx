import { ArrowBigUp, MapPin, Trash2, ArrowRight, Pencil, User } from "lucide-react";

const SEVERITY_STYLES = {
  High: "bg-red-100 text-red-700 border-red-200",
  Medium: "bg-amber-100 text-amber-700 border-amber-200",
  Low: "bg-emerald-100 text-emerald-700 border-emerald-200",
};

export default function IssueCard({
  issue,
  user,
  onUpvote,
  onStatusChange,
  onDelete,
  onEdit,
}) {
  const creatorId = issue.createdBy?._id || issue.createdBy;
  const currentUserId = user?._id || user?.id;
  const isOwner = Boolean(currentUserId && creatorId && String(creatorId) === String(currentUserId));
  const reporterName = isOwner
    ? "You"
    : issue.createdBy?.name || "Resident";

  const nextStatus =
    issue.status === "Open"
      ? "In Progress"
      : issue.status === "In Progress"
      ? "Resolved"
      : null;

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition">
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded">
          {issue.category}
        </span>
        <span
          className={`text-xs font-semibold px-2.5 py-0.5 rounded border ${
            SEVERITY_STYLES[issue.severity] || SEVERITY_STYLES.Medium
          }`}
        >
          {issue.severity}
        </span>
      </div>

      <h3 className="font-semibold text-slate-800 mt-2.5 text-base leading-snug">
        {issue.title}
      </h3>

      <p className="flex items-center gap-1 text-xs text-slate-500 mt-2">
        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        {issue.location}
      </p>

      {/* Reported by badge */}
      <div className="flex items-center justify-between text-xs text-slate-500 mt-2">
        <span className="inline-flex items-center gap-1">
          <User className="w-3.5 h-3.5 text-slate-400" />
          Reported by{" "}
          <strong className={isOwner ? "text-amber-700" : "text-slate-700"}>
            {reporterName}
          </strong>
        </span>

        {isOwner && (
          <button
            type="button"
            onClick={() => onEdit(issue)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-amber-700 px-2 py-0.5 rounded hover:bg-amber-50 transition"
          >
            <Pencil className="w-3 h-3" />
            Edit
          </button>
        )}
      </div>

      <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        {user?.role === "citizen" ? (
          <button
            type="button"
            onClick={() => onUpvote(issue._id)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-amber-800 text-xs font-semibold transition"
          >
            <ArrowBigUp className="w-4 h-4" />
            <span>{issue.upvotes}</span>
          </button>
        ) : (
          <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-50 text-slate-500 text-xs font-semibold">
            <ArrowBigUp className="w-4 h-4 text-slate-400" />
            <span>{issue.upvotes} Upvotes</span>
          </span>
        )}

        {user?.role === "admin" && (
          <div className="flex items-center gap-1.5">
            {nextStatus && (
              <button
                type="button"
                onClick={() => onStatusChange(issue._id, nextStatus)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium transition"
              >
                <span>{nextStatus === "In Progress" ? "Start Work" : "Resolve"}</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
            <button
              type="button"
              onClick={() => onDelete(issue._id)}
              className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition"
              title="Delete issue"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}