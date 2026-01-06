import { useEffect, useMemo, useState } from "react";
import Layout from "../components/Layout";
import { api } from "../services/api";
import { useToast } from "../components/useToast";

export default function ActivityPage() {
  const toast = useToast();

  const [items, setItems] = useState([]);
  const [cows, setCows] = useState([]);
  const [cowId, setCowId] = useState("");

  const [range, setRange] = useState("today"); // today | week | month
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [stepCount, setStepCount] = useState("");
  const [note, setNote] = useState("");

  const shown = useMemo(() => {
    const base = Array.isArray(items) ? items : [];
    return base.filter((x) => inRange(x.date, range));
  }, [items, range]);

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
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (cowId) load();
    // eslint-disable-next-line
  }, [cowId]);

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
      const res = await api.get("/Activity", { params: { cowId: cid } });
      setItems(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      console.error(e);
      setItems([]);
      setErr("Aktivite verisi çekilemedi.");
      toast.error("Aktivite verisi çekilemedi.");
    } finally {
      setLoading(false);
    }
  }

  async function add(e) {
    e.preventDefault();
    setErr("");

    const cid = Number(cowId);
    const steps = Number(stepCount);

    if (!cid) return toast.error("İnek seçmelisin.");
    if (!Number.isFinite(steps) || steps <= 0) return toast.error("Adım sayısı 1 ve üzeri olmalı.");

    try {
      await api.post("/Activity", {
        cowId: cid,
        date: new Date(date).toISOString(),
        stepCount: steps,
        note: note.trim() || null,
      });

      toast.success("✅ Aktivite eklendi.");
      setStepCount("");
      setNote("");
      setDate(new Date().toISOString().slice(0, 10));
      await load();
    } catch (e) {
      console.error(e);
      setErr("Ekleme başarısız.");
      toast.error("❌ Aktivite eklenemedi.");
    }
  }

  async function del(id) {
    try {
      await api.delete(`/Activity/${id}`);
      toast.success("🗑️ Aktivite silindi.");
      await load();
    } catch (e) {
      console.error(e);
      toast.error("❌ Aktivite silinemedi.");
    }
  }

  return (
    <Layout title="Aktivite" subtitle="İnek seç → filtrele → ekle/sil">
      {err ? <div className="errorBox">{err}</div> : null}

      <div className="card" style={{ padding: 16 }}>
        <div className="row">
          <div className="field">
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

          <button className="btn btnPrimary" type="button" onClick={load}>
            Yenile
          </button>

          <button className={range === "today" ? "pill pillActive" : "pill"} type="button" onClick={() => setRange("today")}>
            Bugün
          </button>
          <button className={range === "week" ? "pill pillActive" : "pill"} type="button" onClick={() => setRange("week")}>
            Bu Hafta
          </button>
          <button className={range === "month" ? "pill pillActive" : "pill"} type="button" onClick={() => setRange("month")}>
            Bu Ay
          </button>

          {loading ? <span className="muted">Yükleniyor…</span> : null}
        </div>

        <form onSubmit={add} className="row" style={{ marginTop: 14 }}>
          <div className="field">
            <div className="label">Tarih</div>
            <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>

          <div className="field" style={{ minWidth: 200 }}>
            <div className="label">Adım</div>
            <input className="input" value={stepCount} onChange={(e) => setStepCount(e.target.value)} placeholder="örn: 1200" />
          </div>

          <div className="field" style={{ flex: 1, minWidth: 260 }}>
            <div className="label">Not</div>
            <input className="input" value={note} onChange={(e) => setNote(e.target.value)} placeholder="opsiyonel" />
          </div>

          <button className="btn btnPrimary" type="submit">
            Ekle
          </button>
        </form>

        <div className="muted" style={{ marginTop: 12, fontWeight: 800 }}>
          Gösterilen: <b>{shown.length}</b> / Toplam: <b>{items.length}</b>
        </div>

        <div className="card tableWrap" style={{ marginTop: 12 }}>
          <table>
            <thead>
              <tr>
                <th>Id</th>
                <th>CowId</th>
                <th>Tarih</th>
                <th>Adım</th>
                <th>Not</th>
                <th style={{ textAlign: "right" }}>İşlem</th>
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
                    <td>{fmt(x.date)}</td>
                    <td>{x.stepCount}</td>
                    <td>{x.note ?? "-"}</td>
                    <td style={{ textAlign: "right" }}>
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
      </div>
    </Layout>
  );
}

function fmt(v) {
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return String(v ?? "-");
  return d.toLocaleDateString("tr-TR");
}

function inRange(dateVal, range) {
  const d = new Date(dateVal);
  if (Number.isNaN(d.getTime())) return false;

  const now = new Date();
  now.setHours(0, 0, 0, 0);

  const target = new Date(d);
  target.setHours(0, 0, 0, 0);

  if (range === "today") return target.getTime() === now.getTime();

  if (range === "week") {
    const start = new Date(now);
    start.setDate(now.getDate() - 6);
    return target >= start && target <= now;
  }

  const start = new Date(now);
  start.setDate(now.getDate() - 29);
  return target >= start && target <= now;
}
