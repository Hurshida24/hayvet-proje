import { useEffect, useMemo, useState } from "react";
import { api } from "../services/api";
import { useToast } from "../components/useToast";
import Layout from "../components/Layout";

export default function TreatmentPage() {
  const toast = useToast();

  const [cows, setCows] = useState([]);
  const [cowId, setCowId] = useState("");

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const [tab, setTab] = useState("active"); // active | completed | history
  const [activeDays, setActiveDays] = useState(7);

  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [type, setType] = useState("Mastitis");
  const [note, setNote] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/Cows");
        const list = Array.isArray(res.data) ? res.data : [];
        setCows(list);
        if (!cowId && list.length) setCowId(String(list[0].id));
      } catch (e) {
        console.error(e);
        setErr("Cows listesi alınamadı.");
        toast.error("Cows listesi alınamadı.");
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function load() {
    setLoading(true);
    setErr("");

    const cid = Number(cowId);
    if (!cid) {
      setItems([]);
      setLoading(false);
      setErr("İnek seçmelisin.");
      toast.error("İnek seçmelisin.");
      return;
    }

    try {
      const days = tab === "active" ? activeDays : tab === "history" ? 3650 : activeDays;

      const res = await api.get("/Treatment", {
        params: { cowId: cid, activeDays: days },
      });

      setItems(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      console.error(e);
      setItems([]);
      setErr("Treatment verisi çekilemedi.");
      toast.error("Treatment verisi çekilemedi.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (cowId) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cowId, tab, activeDays]);

  const shown = useMemo(() => {
    if (tab === "completed") return items.filter((x) => String(x.note || "").includes("✅ Tamamlandı"));
    if (tab === "active") return items.filter((x) => !String(x.note || "").includes("✅ Tamamlandı"));
    return items;
  }, [items, tab]);

  async function add(e) {
    e.preventDefault();
    setErr("");

    const cid = Number(cowId);
    if (!cid) return toast.error("İnek seçmelisin.");
    if (!type.trim()) return toast.error("Type zorunlu.");

    try {
      await api.post("/Treatment", {
        cowId: cid,
        date: new Date(date).toISOString(),
        type: type.trim(),
        note: note.trim() || null,
      });

      toast.success("✅ Tedavi eklendi.");
      setType("Mastitis");
      setNote("");
      setDate(new Date().toISOString().slice(0, 10));
      await load();
    } catch (e) {
      console.error(e);
      setErr("Ekleme başarısız.");
      toast.error("❌ Tedavi eklenemedi.");
    }
  }

  async function del(id) {
    setErr("");
    try {
      await api.delete(`/Treatment/${id}`);
      toast.success("🗑️ Tedavi silindi.");
      await load();
    } catch (e) {
      console.error(e);
      setErr("Silme başarısız.");
      toast.error("❌ Silme başarısız.");
    }
  }

  return (
    <Layout title="Tedavi" subtitle="Aktif / Tamamlanan / Geçmiş">
      {err ? <div className="errorBox">{err}</div> : null}

      <div className="card" style={{ padding: 16 }}>
        <div className="row" style={{ gap: 10, alignItems: "end", flexWrap: "wrap" }}>
          <div className="field" style={{ minWidth: 260 }}>
            <div className="label">İnek Seç</div>
            <select className="select" value={cowId} onChange={(e) => setCowId(e.target.value)}>
              <option value="">İnek seçiniz...</option>
              {cows.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} • {c.identityCode}
                </option>
              ))}
            </select>
          </div>

          <button className="btn" type="button" onClick={load} disabled={loading}>
            {loading ? "Yükleniyor…" : "Yenile"}
          </button>

          <button
            className={tab === "active" ? "pill pillActive" : "pill"}
            type="button"
            onClick={() => setTab("active")}
          >
            Aktif
          </button>

          <button
            className={tab === "completed" ? "pill pillActive" : "pill"}
            type="button"
            onClick={() => setTab("completed")}
          >
            Tamamlananlar
          </button>

          <button
            className={tab === "history" ? "pill pillActive" : "pill"}
            type="button"
            onClick={() => setTab("history")}
          >
            Tedavi Geçmişi
          </button>

          {tab === "active" ? (
            <div className="field" style={{ minWidth: 180 }}>
              <div className="label">Aktif Gün</div>
              <select
                className="select"
                value={activeDays}
                onChange={(e) => setActiveDays(Number(e.target.value))}
              >
                <option value={3}>3 gün</option>
                <option value={7}>7 gün</option>
                <option value={14}>14 gün</option>
                <option value={30}>30 gün</option>
              </select>
            </div>
          ) : null}

          {loading ? <div className="helper">Yükleniyor…</div> : null}
        </div>

        <form onSubmit={add} className="row" style={{ marginTop: 14, gap: 10, flexWrap: "wrap" }}>
          <div className="field">
            <div className="label">Tarih</div>
            <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>

          <div className="field" style={{ minWidth: 240 }}>
            <div className="label">Tür</div>
            <input
              className="input"
              value={type}
              onChange={(e) => setType(e.target.value)}
              placeholder="örn: Mastitis"
            />
          </div>

          <div className="field" style={{ flex: 1, minWidth: 320 }}>
            <div className="label">Not (opsiyonel)</div>
            <input
              className="input"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="örn: 3 gün antibiyotik"
            />
          </div>

          <button className="btn btnPrimary" type="submit">
            Ekle
          </button>
        </form>

        <div className="helper" style={{ marginTop: 10 }}>
          Gösterilen: {shown.length} / Toplam: {items.length}
        </div>

        <div className="card tableWrap" style={{ marginTop: 12 }}>
          <table>
            <thead>
              <tr>
                <th>Id</th>
                <th>CowId</th>
                <th>Tarih</th>
                <th>Tür</th>
                <th>Not</th>
                <th style={{ width: 140 }}>İşlem</th>
              </tr>
            </thead>
            <tbody>
              {shown.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ opacity: 0.7 }}>
                    Kayıt yok.
                  </td>
                </tr>
              ) : (
                shown.map((x) => (
                  <tr key={x.id}>
                    <td>{x.id}</td>
                    <td>{x.cowId}</td>
                    <td>{formatDate(x.date)}</td>
                    <td>{x.type}</td>
                    <td>{x.note ?? "-"}</td>
                    <td>
                      <button className="btn" type="button" onClick={() => del(x.id)}>
                        Sil
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="helper" style={{ marginTop: 10 }}>
          “Tamamlandı” için en doğru çözüm backend’e PUT/PATCH eklemek.
        </div>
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
