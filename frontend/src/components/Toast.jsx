import { createContext, useContext, useMemo, useState } from "react";

const ToastCtx = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  function push(type, message) {
    const id = crypto.randomUUID?.() ?? String(Date.now() + Math.random());
    setToasts((t) => [...t, { id, type, message }]);
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, 2600);
  }

  const api = useMemo(
    () => ({
      success: (m) => push("success", m),
      error: (m) => push("error", m),
      info: (m) => push("info", m),
    }),
    []
  );

  return (
    <ToastCtx.Provider value={api}>
      {children}

      {/* basit toast UI */}
      <div style={{ position: "fixed", right: 16, top: 16, display: "grid", gap: 10, zIndex: 9999 }}>
        {toasts.map((t) => (
          <div
            key={t.id}
            style={{
              padding: "12px 14px",
              borderRadius: 12,
              background:
                t.type === "success" ? "#ecfdf5" : t.type === "error" ? "#fff1f2" : "#eff6ff",
              border:
                t.type === "success" ? "1px solid rgba(16,185,129,.25)" : t.type === "error" ? "1px solid rgba(244,63,94,.25)" : "1px solid rgba(59,130,246,.25)",
              color: "#0f172a",
              fontWeight: 900,
              boxShadow: "0 10px 26px rgba(15,23,42,.14)",
              minWidth: 240,
            }}
          >
            {t.message}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastCtx);
  if (!ctx) {
    // Provider yoksa sayfayı çökertmesin diye güvenli fallback
    return { success: console.log, error: console.error, info: console.log };
  }
  return ctx;
}
