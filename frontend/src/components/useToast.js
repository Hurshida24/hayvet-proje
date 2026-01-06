import { useContext } from "react";
import { ToastCtx } from "./ToastProvider";

export function useToast() {
  const ctx = useContext(ToastCtx);

  if (!ctx) {
    throw new Error("useToast() ToastProvider içinde kullanılmalı.");
  }

  return ctx;
}
