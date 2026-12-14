/**
 * Props:
 * @param {string} title
 * @param {string} description
 * @param {string} actionLabel - optional CTA button text
 * @param {function} onAction - optional CTA click handler
 * @param {boolean} darkMode
 */

function EmptyState({ title, description, actionLabel, onAction, darkMode = false }) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-12 text-center ${
        darkMode ? "border-slate-700 bg-slate-900/40" : "border-emerald-200 bg-emerald-50/40"
      }`}
    >
      <div className={`mb-3 text-3xl ${darkMode ? "text-slate-600" : "text-emerald-300"}`}>◎</div>
      <h3 className={`text-lg font-semibold ${darkMode ? "text-white" : "text-slate-900"}`}>{title}</h3>
      {description && (
        <p className={`mt-2 max-w-sm text-sm leading-6 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
          {description}
        </p>
      )}
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 min-h-[44px] rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-orange-400"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default EmptyState;
