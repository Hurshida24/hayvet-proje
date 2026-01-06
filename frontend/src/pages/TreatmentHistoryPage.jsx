import { useEffect, useMemo, useState } from "react";
import { api } from "../services/api";
import Layout from "../components/Layout";
import { useToast } from "../components/useToast";

export default function TreatmentHistoryPage() {
  const toast = useToast();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const subtitle = useMemo(
    () => `Tamamlanan tedaviler (${items.length})`,
    [items.length]
  );

  async function load() {
    setLoading(true);
    try {
      const res = await api.get("/Treatment", { params: { includeDone: true } });
      const all = Array.isArray(res.data) ? res.data : [];
      setItems(all.filter((x) => x.isDone === true));
    } catch (e) {
      console.error(e);
      setItems([]);
      toast.error(e?.prettyMessage || "Tedavi geçmişi çekilemedi.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line
  }, []);

  return (
    <Layout title="Tedavi Geçmişi" subtitle={subtitle}>
      <div className="row" style={{ gap: 10, alignItems: "center", marginBottom: 12 }}>
        <button className="btn" type="button" onClick={load} disabled={loading}>
          {loading ? "Yükleniyor…" : "Yenile"}
        </button>
        <span className="muted">
          Gösterilen: {items.length} / Toplam: {items.length}
        </span>
      </div>

      <div className="card tableWrap">
        <table>
          <thead>
            <tr>
              <th>Id</th>
              <th>CowId</th>
              <th>Tür</th>
              <th>Tarih</th>
              <th>Not</th>
            </tr>
          </thead>

          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={5} className="muted" style={{ padding: "14px 10px" }}>
                  Tamamlanan tedavi yok.
                </td>
              </tr>
            ) : (
              items.map((x) => (
                <tr key={x.id}>
                  <td>{x.id}</td>
                  <td>{x.cowId}</td>
                  <td>{x.type ?? "-"}</td>
                  <td>{formatDate(x.date)}</td>
                  <td>{x.note ?? "-"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

function formatDate(v) {
  if (!v) return "-";
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return String(v);
  return d.toLocaleDateString("tr-TR");
}
