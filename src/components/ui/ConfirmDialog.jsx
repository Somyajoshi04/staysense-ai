import Modal from "./Modal";

/**
 * Props:
 * @param {boolean} isOpen
 * @param {string} title
 * @param {string} message
 * @param {string} confirmLabel
 * @param {string} cancelLabel
 * @param {boolean} isDestructive - styles the confirm button as a danger action
 * @param {boolean} isProcessing - disables buttons and shows a busy label while the action runs
 * @param {function} onConfirm
 * @param {function} onCancel
 * @param {boolean} darkMode
 */

function ConfirmDialog({
  isOpen,
  title = "Are you sure?",
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  isDestructive = true,
  isProcessing = false,
  onConfirm,
  onCancel,
  darkMode = false,
}) {
  return (
    <Modal isOpen={isOpen} onClose={isProcessing ? undefined : onCancel}>
      <h3 className={`text-lg font-semibold ${darkMode ? "text-white" : "text-slate-900"}`}>{title}</h3>
      {message && (
        <p className={`mt-2 text-sm leading-6 ${darkMode ? "text-slate-300" : "text-slate-600"}`}>{message}</p>
      )}
      <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          disabled={isProcessing}
          className={`min-h-[44px] rounded-lg border px-4 py-2 text-sm font-semibold transition disabled:opacity-50 ${
            darkMode
              ? "border-slate-600 text-slate-200 hover:bg-slate-800"
              : "border-slate-200 text-slate-700 hover:bg-slate-50"
          }`}
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={onConfirm}
          disabled={isProcessing}
          className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-semibold text-white transition disabled:opacity-50 ${
            isDestructive ? "bg-red-600 hover:bg-red-500" : "bg-emerald-600 hover:bg-emerald-500"
          }`}
        >
          {isProcessing ? "Please wait..." : confirmLabel}
        </button>
      </div>
    </Modal>
  );
}

export default ConfirmDialog;
