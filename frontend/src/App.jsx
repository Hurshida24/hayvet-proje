import { Routes, Route, Navigate } from "react-router-dom";

import DashboardPage from "./pages/DashboardPage.jsx";
import CowsPage from "./pages/CowsPage.jsx";
import CowDetailPage from "./pages/CowDetailPage.jsx";
import MilkPage from "./pages/MilkPage.jsx";
import TreatmentPage from "./pages/TreatmentPage.jsx";
import TreatmentHistoryPage from "./pages/TreatmentHistoryPage.jsx";
import ActivityPage from "./pages/ActivityPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/cows" element={<CowsPage />} />
      <Route path="/cows/:id" element={<CowDetailPage />} />
      <Route path="/milk" element={<MilkPage />} />
      <Route path="/treatment" element={<TreatmentPage />} />
      <Route path="/treatment-history" element={<TreatmentHistoryPage />} />
      <Route path="/activity" element={<ActivityPage />} />
      <Route path="*" element={<div style={{ padding: 24 }}>404</div>} />
    </Routes>
  );
}
