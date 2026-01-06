import { createContext, useCallback, useEffect, useRef, useState } from "react";
import "./toast.css";

export const ToastCtx = createContext(null);

function makeId() {
  try {
    return crypto?.randomUUID?.() ?? `${Date.now()}_${Math.random().toString(16).slice(2)}`;
  } catch {
    return `${Date.now()}_${Math.random().toString(16).slice(2)}`;
  }
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timersRef = useRef(new Map());

  const remove = useCallback((id) => {
    const t = timersRef.current.get(id);
    if (t) {
      clearTimeout(t);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const push = useCallback(
    (type, message, opts = {}) => {
      const id = makeId();
      const duration = Number(opts.duration) > 0 ? Number(opts.duration) : 2200;

      setToasts((prev) => [...prev, { id, type, message, duration }].slice(-4));

      const timeoutId = window.setTimeout(() => remove(id), duration);
      timersRef.current.set(id, timeoutId);
    },
    [remove]
  );

  const value = {
    success: (msg, opts) => push("success", msg, opts),
    error: (msg, opts) => push("error", msg, opts),
    info: (msg, opts) => push("info", msg, opts),
    remove,
    clearAll: () => {
      for (const [, tid] of timersRef.current.entries()) clearTimeout(tid);
      timersRef.current.clear();
      setToasts([]);
    },
  };

  useEffect(() => {
    return () => {
      for (const [, tid] of timersRef.current.entries()) clearTimeout(tid);
      timersRef.current.clear();
    };
  }, []);

  return (
    <ToastCtx.Provider value={value}>
      {children}
      <ToastStack toasts={toasts} onClose={remove} />
    </ToastCtx.Provider>
  );
}

function ToastStack({ toasts, onClose }) {
  return (
    <div className="toastWrap" aria-live="polite" aria-relevant="additions">
      {toasts.map((t) => (
        <div key={t.id} className={`toastCard toast-${t.type}`}>
          <div className="toastLeft">
            <div className="toastTitle">{titleOf(t.type)}</div>
            <div className="toastMsg">{t.message}</div>
          </div>
          <button className="toastX" onClick={() => onClose(t.id)} type="button" aria-label="Kapat">
            ×
          </button>
        </div>
      ))}
    </div>
  );
}

function titleOf(type) {
  if (type === "success") return "Başarılı";
  if (type === "error") return "Hata";
  return "Bilgi";
}
