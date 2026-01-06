import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE, // örn: https://localhost:7145/api
  headers: { "Content-Type": "application/json" },
});

// ✅ EKLENDİ: Alerts Summary çağrısı
// Backend endpoint: GET /api/alerts/summary?from=YYYY-MM-DD&to=YYYY-MM-DD&group=Hepsi
export function getAlertsSummary(params = {}) {
  return api.get("/alerts/summary", { params });
}
