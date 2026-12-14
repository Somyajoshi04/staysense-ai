import { useEffect } from "react";

/**
 * Props:
 * @param {string} message
 * @param {string} type - 'error' | 'success' | 'info'
 * @param {function} onClose - optional callback fired when the toast should be dismissed
 * @param {number|null} autoDismiss - ms before auto-dismissing (default 5000, pass null to disable)
 */

function Toast({ message, type = 'error', onClose, autoDismiss = 5000 }) {
  const bgColor = type === 'error' ? '#ef4444' : type === 'success' ? '#10b981' : '#3b82f6';

  useEffect(() => {
    if (!onClose || autoDismiss === null) return undefined;
    const timer = setTimeout(onClose, autoDismiss);
    return () => clearTimeout(timer);
  }, [onClose, autoDismiss, message]);

  if (!message) return null;

  return (
    <div
      role="alert"
      style={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: "12px",
        padding: "14px 16px",
        borderRadius: "12px",
        backgroundColor: bgColor,
        color: "white",
        marginBottom: "16px",
        boxShadow: "0 8px 20px rgba(0, 0, 0, 0.18)",
        wordBreak: "break-word",
      }}
    >
      <span style={{ fontSize: "0.9rem", lineHeight: 1.4 }}>{message}</span>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          style={{
            flexShrink: 0,
            background: "transparent",
            border: "none",
            color: "white",
            fontSize: "1rem",
            lineHeight: 1,
            cursor: "pointer",
            opacity: 0.85,
            padding: "2px 4px",
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default Toast;