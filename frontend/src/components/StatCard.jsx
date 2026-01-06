export default function StatCard({ title, value }) {
  return (
    <div className="card" style={{ padding: 14, display: "flex", gap: 12, alignItems: "center" }}>
      <div style={{ width: 42, height: 42, borderRadius: 12, background: "#eef7f0" }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, color: "#6b7280", fontWeight: 700 }}>{title}</div>
        <div style={{ fontSize: 22, fontWeight: 900 }}>{value}</div>
      </div>
    </div>
  );
}
