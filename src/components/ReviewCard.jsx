import { memo } from "react";

function ReviewCard({ review, darkMode, onEdit, onDelete }) {
  const id = review._id || review.id;

  return (
    <div
      className={`rounded-2xl border p-5 transition hover:-translate-y-0.5 ${
        darkMode ? "border-white/10 bg-slate-800/70" : "border-emerald-100 bg-slate-50"
      }`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <p className={`break-words font-semibold ${darkMode ? "text-white" : "text-slate-900"}`}>{review.guestName}</p>
          <p className={`mt-1 break-words text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>{review.text}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
              review.sentiment === "positive"
                ? "bg-emerald-500/15 text-emerald-300"
                : review.sentiment === "negative"
                ? "bg-orange-500/15 text-orange-300"
                : "bg-slate-500/20 text-slate-300"
            }`}
          >
            {review.sentiment}
          </span>
          <span className={`text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>★ {review.rating}/5</span>
        </div>
      </div>

      <div className={`mt-4 flex flex-wrap items-center gap-2 text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
        <span>{review.date ? new Date(review.date).toLocaleDateString() : "N/A"}</span>
        {review.themes?.length > 0 && (
          <>
            <span>•</span>
            {review.themes.map((theme) => (
              <span
                key={theme}
                className={`rounded-full px-2.5 py-1 text-xs ${darkMode ? "bg-slate-700 text-slate-300" : "bg-emerald-50 text-emerald-700"}`}
              >
                {theme}
              </span>
            ))}
          </>
        )}
      </div>

      <div className="mt-4 flex gap-2">
        <button
          onClick={() => onEdit(review)}
          className="min-h-[44px] flex-1 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-500"
        >
          ✎ Edit
        </button>
        <button
          onClick={() => onDelete(id)}
          className="min-h-[44px] flex-1 rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-red-500"
        >
          ✕ Delete
        </button>
      </div>
    </div>
  );
}

export default memo(ReviewCard);
