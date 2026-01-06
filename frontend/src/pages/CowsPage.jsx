import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";
import Layout from "../components/Layout";

export default function CowsPage() {
  const nav = useNavigate();

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  // form
  const [name, setName] = useState("Alaca");
  const [identityCode, setIdentityCode] = useState("RFID-90001");
  const [gender, setGender] = useState("Dişi");
  const [birthDate, setBirthDate] = useState("2022-03-15");

  async function load() {
    setLoading(true);
    setErr("");
    setMsg("");
    try {
      const res = await api.get("/Cows");
      setRows(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      console.error(e);
      setErr("Cows verisi alınamadı.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function addCow(e) {
    e?.preventDefault?.();
    setErr("");
    setMsg("");

    const payload = {
      name: name.trim(),
      identityCode: identityCode.trim(),
      gender,
      birthDate: birthDate ? new Date(birthDate).toISOString() : null,
    };

    if (!payload.name) return setErr("Ad zorunlu.");
    if (!payload.identityCode) return setErr("IdentityCode zorunlu.");

    try {
      await api.post("/Cows", payload);
      setMsg("✅ Hayvan eklendi.");
      await load();
    } catch (e) {
      console.error(e);
      setErr("❌ Eklenemedi. Backend validasyon hatası olabilir.");
    }
  }

  return (
    <Layout title="Hayvanlar" desc="Hayvan listesi (liste + ekle) — satıra tıkla: Detay">
      {err ? <div className="errorBox">{err}</div> : null}
      {msg ? <div className="helper" style={{ color: "#166534" }}>{msg}</div> : null}

      <div className="card" style={{ padding: 16 }}>
        <form onSubmit={addCow}>
          <div
            className="row"
            style={{
              alignItems: "end",
            }}
          >
            <div className="field">
              <div className="label">Ad</div>
              <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            <div className="field">
              <div className="label">IdentityCode (RFID/Küpe)</div>
              <input
                className="input"
                value={identityCode}
                onChange={(e) => setIdentityCode(e.target.value)}
              />
            </div>

            <div className="field">
              <div className="label">Cinsiyet</div>
              <select className="select" value={gender} onChange={(e) => setGender(e.target.value)}>
                <option>Dişi</option>
                <option>Erkek</option>
              </select>
            </div>

            <div className="field">
              <div className="label">Doğum Tarihi</div>
              <input
                className="input"
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
              />
            </div>

            <button className="btn btnPrimary" type="submit" disabled={loading}>
              + Ekle
            </button>

            <button className="btn" type="button" onClick={load} disabled={loading}>
              Yenile
            </button>

            {loading ? <div className="helper">Yükleniyor…</div> : null}
          </div>
        </form>

        <div className="helper" style={{ marginTop: 10 }}>
          Toplam: <b>{rows.length}</b>
        </div>

        <div className="card tableWrap" style={{ marginTop: 12 }}>
          <table>
            <thead>
              <tr>
                <th style={{ width: 70 }}>Id</th>
                <th>Ad</th>
                <th>IdentityCode</th>
                <th>Cinsiyet</th>
                <th>Doğum</th>
              </tr>
            </thead>

            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ color: "rgba(15,23,42,.55)" }}>
                    Kayıt yok.
                  </td>
                </tr>
              ) : (
                rows.map((r) => (
                  <tr
                    key={r.id}
                    onClick={() => nav(`/cows/${r.id}`)}
                    title="Detay için tıkla"
                    style={{ cursor: "pointer" }}
                  >
                    <td>{r.id}</td>
                    <td style={{ fontWeight: 950 }}>{r.name}</td>
                    <td>{r.identityCode}</td>
                    <td>{r.gender}</td>
                    <td>{formatDate(r.birthDate)}</td>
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

function formatDate(x) {
  if (!x) return "-";
  const d = new Date(x);
  if (Number.isNaN(d.getTime())) return String(x);
  return d.toLocaleDateString("tr-TR");
}
