import { useEffect, useMemo, useState } from "react";
import Layout from "../components/Layout";
import { api } from "../services/api";

function formatDateTR(x) {
  if (!x) return "-";
  const d = new Date(x);
  if (Number.isNaN(d.getTime())) return String(x);
  return d.toLocaleDateString("tr-TR");
}

function toISODateOnly(x) {
  // yyyy-mm-dd
  return String(x ?? "").slice(0, 10);
}

export default function MilkPage() {
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const [cows, setCows] = useState([]);
  const [rows, setRows] = useState([]);

  // form
  const [cowId, setCowId] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [liters, setLiters] = useState("10");

  // ✅ CowId yerine tabloda göstereceğimiz: İsim + TC/RFID
  const cowMap = useMemo(() => {
    const m = new Map();
    for (const c of cows) m.set(c.id, c);
    return m;
  }, [cows]);

  const totalLiters = useMemo(() => {
    return rows.reduce((s, x) => s + Number(x.liters ?? 0), 0);
  }, [rows]);

  async function loadAll() {
    setLoading(true);
    setErr("");
    setMsg("");

    try {
      const [cowsRes, milkRes] = await Promise.all([api.get("/Cows"), api.get("/Milk")]);

      const cowsArr = Array.isArray(cowsRes.data) ? cowsRes.data : [];
      setCows(cowsArr);

      const milkArr = Array.isArray(milkRes.data) ? milkRes.data : [];
      // ✅ Yeni kayıt en üstte görünsün
      milkArr.sort((a, b) => {
        const ad = new Date(a.date ?? 0).getTime();
        const bd = new Date(b.date ?? 0).getTime();
        return bd - ad;
      });
      setRows(milkArr);

      // ilk hayvanı otomatik seç
      if (!cowId && cowsArr.length > 0) {
        setCowId(String(cowsArr[0].id));
      }
    } catch (e) {
      console.error(e);
      setErr("Süt verileri alınamadı. API / CORS / https kontrol et.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line
  }, []);

  async function addMilk(e) {
    e?.preventDefault?.();
    setErr("");
    setMsg("");

    const cid = Number(cowId);
    const L = Number(liters);

    if (!cid) return setErr("İnek seç.");
    if (!date) return setErr("Tarih seç.");
    if (!Number.isFinite(L) || L <= 0) return setErr("Litre 1 gibi pozitif sayı olmalı.");

    // Backend modeline göre: cowId, date, liters
    const payload = {
      cowId: cid,
      date: new Date(date).toISOString(),
      liters: L,
    };

    try {
      await api.post("/Milk", payload);
      setMsg("✅ Süt kaydı eklendi.");
      await loadAll();
    } catch (e) {
      console.error(e);
      setErr("❌ Eklenemedi. Backend Milk POST alanları (cowId/date/liters) uyuyor mu kontrol et.");
    }
  }

  const selectedCow = useMemo(() => {
    const cid = Number(cowId);
    return cowMap.get(cid);
  }, [cowId, cowMap]);

  return (
    <Layout title="Süt" desc="Süt kayıtları (liste + ekle)">
      {err ? <div className="errorBox">{err}</div> : null}
      {msg ? <div className="helper" style={{ color: "#166534" }}>{msg}</div> : null}

      <div className="card" style={{ padding: 16 }}>
        {/* ✅ Üst form */}
        <form onSubmit={addMilk}>
          <div className="row" style={{ alignItems: "end", gap: 12, flexWrap: "wrap" }}>
            <div className="field" style={{ minWidth: 280 }}>
              <div className="label">İnek Seç</div>

              <select
                className="select"
                value={cowId}
                onChange={(e) => setCowId(e.target.value)}
              >
                {cows.length === 0 ? (
                  <option value="">(Önce hayvan ekle)</option>
                ) : (
                  cows.map((c) => (
                    <option key={c.id} value={String(c.id)}>
                      {c.name} • {c.identityCode}
                    </option>
                  ))
                )}
              </select>
            </div>

            <button className="btn" type="button" onClick={loadAll} disabled={loading}>
              Yenile
            </button>

            <div className="field" style={{ minWidth: 200 }}>
              <div className="label">Tarih</div>
              <input
                className="input"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            <div className="field" style={{ minWidth: 200 }}>
              <div className="label">Litre</div>
              <input
                className="input"
                value={liters}
                onChange={(e) => setLiters(e.target.value)}
                inputMode="decimal"
              />
            </div>

            <button className="btn btnPrimary" type="submit" disabled={loading || !cowId}>
              + Ekle
            </button>

            {loading ? <div className="helper">Yükleniyor…</div> : null}
          </div>

          {/* ✅ küçük bilgi satırı */}
          <div className="helper" style={{ marginTop: 10 }}>
            Seçili inek:{" "}
            <b>
              {selectedCow ? `${selectedCow.name} • ${selectedCow.identityCode}` : "-"}
            </b>
            {"  "}• Toplam Kayıt: <b>{rows.length}</b> • Toplam Litre: <b>{totalLiters}</b> L
          </div>
        </form>

        {/* ✅ Tablo: ID/CowId YOK — yerine TC + İsim */}
        <div className="card tableWrap" style={{ marginTop: 12 }}>
          <table>
            <thead>
              <tr>
                <th>TC / RFID</th>
                <th>İnek Adı</th>
                <th style={{ width: 120 }}>Litre</th>
                <th style={{ width: 160 }}>Tarih</th>
              </tr>
            </thead>

            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={4} style={{ color: "rgba(15,23,42,.55)" }}>
                    Kayıt yok.
                  </td>
                </tr>
              ) : (
                rows.map((r, i) => {
                  const cid = r.cowId ?? r.cow?.id;
                  const c = cowMap.get(cid) || r.cow || null;

                  const tc = c?.identityCode ?? r.cow?.identityCode ?? "-";
                  const name = c?.name ?? r.cow?.name ?? "-";

                  return (
                    <tr key={r.id ?? `${toISODateOnly(r.date)}-${cid}-${i}`}>
                      <td style={{ fontWeight: 800 }}>{tc}</td>
                      <td style={{ fontWeight: 900 }}>{name}</td>
                      <td>{Number(r.liters ?? 0)}</td>
                      <td>{formatDateTR(r.date)}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
