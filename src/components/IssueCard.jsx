import { useRef } from "react";
import gsap from "gsap";
import { ArrowBigUp, MapPin, Trash2, ArrowRight, Pencil, User } from "lucide-react";

const SEVERITY_STYLES = {
  High: "bg-red-500/10 text-red-600 border-red-200",
  Medium: "bg-amber-500/10 text-amber-700 border-amber-200",
  Low: "bg-emerald-500/10 text-emerald-700 border-emerald-200",
};

export default function IssueCard({
  issue,
  user,
  onUpvote,
  onStatusChange,
  onDelete,
  onEdit,
}) {
  const cardRef = useRef(null);
  const upvoteBtnRef = useRef(null);

  const creatorId = issue.createdBy?._id || issue.createdBy;
  const currentUserId = user?._id || user?.id;
  const isOwner = Boolean(
    currentUserId && creatorId && String(creatorId) === String(currentUserId)
  );
  const reporterName = isOwner ? "You" : issue.createdBy?.name || "Resident";

  const nextStatus =
    issue.status === "Open"
      ? "In Progress"
      : issue.status === "In Progress"
      ? "Resolved"
      : null;

  // GSAP Smooth Hover Lift
  const handleMouseEnter = () => {
    gsap.to(cardRef.current, {
      y: -5,
      scale: 1.01,
      boxShadow: "0 14px 28px -8px rgba(15, 23, 42, 0.12)",
      borderColor: "#f59e0b",
      duration: 0.28,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, {
      y: 0,
      scale: 1,
      boxShadow: "0 1px 3px 0 rgba(15, 23, 42, 0.06)",
      borderColor: "#e2e8f0",
      duration: 0.28,
      ease: "power2.out",
    });
  };

  // GSAP Upvote Pop Animation
  const handleUpvoteClick = () => {
    gsap.fromTo(
      upvoteBtnRef.current,
      { scale: 0.85 },
      { scale: 1, duration: 0.35, ease: "back.out(2.5)" }
    );
    onUpvote(issue._id);
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="gsap-issue-card group bg-white p-4 rounded-xl border border-slate-200 shadow-sm transition-colors cursor-default"
    >
      {/* Top Category & Severity */}
      <div className="flex items-start justify-between gap-2">
        <span className="text-[11px] font-semibold tracking-wide uppercase text-slate-600 bg-slate-100 group-hover:bg-amber-50 group-hover:text-amber-800 px-2.5 py-0.5 rounded-md transition-colors">
          {issue.category}
        </span>
        <span
          className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
            SEVERITY_STYLES[issue.severity] || SEVERITY_STYLES.Medium
          }`}
        >
          {issue.severity}
        </span>
      </div>

      {/* Title */}
      <h3 className="font-semibold text-slate-900 group-hover:text-amber-900 mt-3 text-base leading-snug transition-colors">
        {issue.title}
      </h3>

      {/* Location */}
      <p className="flex items-center gap-1.5 text-xs text-slate-500 mt-2">
        <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
        <span>{issue.location}</span>
      </p>

      {/* Reporter & Edit Link */}
      <div className="flex items-center justify-between text-xs text-slate-500 mt-3">
        <span className="inline-flex items-center gap-1.5">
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
            className="relative inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-amber-700 px-2 py-0.5 rounded-md hover:bg-amber-50 transition-all group/edit"
          >
            <Pencil className="w-3 h-3 transition-transform duration-200 group-hover/edit:-rotate-12" />
            <span>Edit</span>
          </button>
        )}
      </div>

      {/* Footer Actions */}
      <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        {user?.role === "citizen" ? (
          <button
            ref={upvoteBtnRef}
            type="button"
            onClick={handleUpvoteClick}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-amber-500 text-slate-700 hover:text-slate-950 text-xs font-bold transition-colors active:scale-95"
          >
            <ArrowBigUp className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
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
                className="group/btn flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-amber-500 text-white hover:text-slate-950 text-xs font-semibold transition-all"
              >
                <span>{nextStatus === "In Progress" ? "Start Work" : "Resolve"}</span>
                <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => onDelete(issue._id)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all hover:scale-110"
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