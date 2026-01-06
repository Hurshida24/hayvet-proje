import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../services/api";

export default function CowDetailPage() {
  const { id } = useParams();
  const cowId = Number(id);

  const [tab, setTab] = useState("milk"); // milk | treatment | activity

  const [cow, setCow] = useState(null);
  const [cowLoading, setCowLoading] = useState(true);
  const [cowErr, setCowErr] = useState("");

  const [milk, setMilk] = useState([]);
  const [treatments, setTreatments] = useState([]);
  const [activities, setActivities] = useState([]);

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  // --------- Mini Form State ---------
  // Milk
  const [milkDate, setMilkDate] = useState(() => todayKey());
  const [milkLiters, setMilkLiters] = useState("10");
  const [milkNote, setMilkNote] = useState("");

  // Treatment
  const [trDate, setTrDate] = useState(() => todayKey());
  const [trNote, setTrNote] = useState("");

  // Activity
  const [actDate, setActDate] = useState(() => todayKey());
  const [actSteps, setActSteps] = useState("1200");
  const [actNote, setActNote] = useState("");

  const title = useMemo(() => {
    if (!cow) return "Hayvan Detayı";
    return `Hayvan Detayı — ${cow.name ?? ""}`.trim();
  }, [cow]);

  // ✅ Cow detayı
  useEffect(() => {
    let cancelled = false;

    async function loadCow() {
      setCowLoading(true);
      setCowErr("");
      try {
        const res = await api.get(`/Cows/${cowId}`);
        if (!cancelled) setCow(res.data);
      } catch (e) {
        console.error(e);
        if (!cancelled) setCowErr("Detay alınamadı. Backend’de GET /api/Cows/{id} var mı?");
      } finally {
        if (!cancelled) setCowLoading(false);
      }
    }

    if (cowId > 0) loadCow();
    return () => {
      cancelled = true;
    };
  }, [cowId]);

  // ✅ Sekmeye göre liste çek
  useEffect(() => {
    loadTabData(tab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, cowId]);

  async function loadTabData(which) {
    setLoading(true);
    setErr("");
    setMsg("");

    try {
      if (which === "treatment") {
        const res = await api.get("/Treatment", { params: { cowId } });
        setTreatments(Array.isArray(res.data) ? res.data : []);
      }

      if (which === "activity") {
        const res = await api.get("/Activity", { params: { cowId } });
        setActivities(Array.isArray(res.data) ? res.data : []);
      }

      if (which === "milk") {
        // 1) /Milk?cowId
        // 2) olmazsa /Milk çekip frontend filtre
        try {
          const res = await api.get("/Milk", { params: { cowId } });
          setMilk(Array.isArray(res.data) ? res.data : []);
        } catch {
          const resAll = await api.get("/Milk");
          const all = Array.isArray(resAll.data) ? resAll.data : [];
          setMilk(all.filter((x) => Number(x.cowId) === cowId));
        }
      }
    } catch (e) {
      console.error(e);
      setErr("Veriler alınamadı. Endpoint/Query kontrol et.");
    } finally {
      setLoading(false);
    }
  }

  // ✅ Silme işlemleri
  async function delTreatment(tId) {
    setErr("");
    setMsg("");
    try {
      await api.delete(`/Treatment/${tId}`);
      setMsg("✅ Tedavi silindi.");
      await loadTabData("treatment");
    } catch (e) {
      console.error(e);
      setErr("Tedavi silinemedi.");
    }
  }

  async function delActivity(aId) {
    setErr("");
    setMsg("");
    try {
      await api.delete(`/Activity/${aId}`);
      setMsg("✅ Aktivite silindi.");
      await loadTabData("activity");
    } catch (e) {
      console.error(e);
      setErr("Aktivite silinemedi.");
    }
  }

  async function delMilk(mId) {
    setErr("");
    setMsg("");
    try {
      await api.delete(`/Milk/${mId}`);
      setMsg("✅ Süt kaydı silindi.");
      await loadTabData("milk");
    } catch (e) {
      console.error(e);
      setErr("Süt kaydı silinemedi (Milk DELETE endpoint var mı?).");
    }
  }

  // ✅ EKLEME: Activity (backend %100 uyumlu)
  async function addActivity(e) {
    e.preventDefault();
    setErr("");
    setMsg("");

    const steps = Number(actSteps);
    if (!steps || steps <= 0) return setErr("Adım sayısı 0 olamaz.");

    try {
      await api.post("/Activity", {
        cowId,
        date: new Date(actDate).toISOString(),
        stepCount: steps,
        note: actNote?.trim() ?? "",
      });

      setMsg("✅ Aktivite eklendi.");
      setActSteps("1200");
      setActNote("");
      setActDate(todayKey());
      await loadTabData("activity");
    } catch (e2) {
      console.error(e2);
      setErr("Aktivite eklenemedi. Backend DTO alanlarını kontrol et.");
    }
  }

  // ✅ EKLEME: Treatment (senin controller’a %100 uyumlu)
  async function addTreatment(e) {
    e.preventDefault();
    setErr("");
    setMsg("");

    if (!trNote.trim()) return setErr("Tedavi notu boş olamaz.");

    try {
      await api.post("/Treatment", {
        cowId,
        date: new Date(trDate).toISOString(),
        note: trNote.trim(),
      });

      setMsg("✅ Tedavi eklendi.");
      setTrNote("");
      setTrDate(todayKey());
      await loadTabData("treatment");
    } catch (e2) {
      console.error(e2);
      setErr("Tedavi eklenemedi. Backend /api/Treatment POST kontrol et.");
    }
  }

  // ✅ EKLEME: Milk (iki farklı payload ile dener)
  async function addMilk(e) {
    e.preventDefault();
    setErr("");
    setMsg("");

    const liters = Number(milkLiters);
    if (!liters || liters <= 0) return setErr("Litre 0 olamaz.");

    const dateIso = new Date(milkDate).toISOString();

    // 1) yaygın model
    try {
      await api.post("/Milk", {
        cowId,
        date: dateIso,
        liters,
        note: milkNote?.trim() ?? "",
      });

      setMsg("✅ Süt kaydı eklendi.");
      setMilkLiters("10");
      setMilkNote("");
      setMilkDate(todayKey());
      await loadTabData("milk");
      return;
    } catch (e1) {
      // 2) bazı projelerde alan isimleri farklı
      try {
        await api.post("/Milk", {
          cowId,
          recordDate: dateIso,
          litre: liters,
          description: milkNote?.trim() ?? "",
        });

        setMsg("✅ Süt kaydı eklendi.");
        setMilkLiters("10");
        setMilkNote("");
        setMilkDate(todayKey());
        await loadTabData("milk");
        return;
      } catch (e2) {
        console.error(e2);
        setErr("Süt eklenemedi. Milk POST body alan adları projende farklı olabilir.");
      }
    }
  }

  return (
    <div style={{ padding: 24, fontFamily: "system-ui" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ margin: 0, fontSize: 46 }}>{title}</h1>
        <Link to="/cows" style={{ textDecoration: "none", fontWeight: 800 }}>
          ← Hayvanlara dön
        </Link>
      </div>

      {cowLoading && <p style={{ opacity: 0.7, marginTop: 10 }}>Detay yükleniyor…</p>}
      {cowErr && <div style={warnBox}>{cowErr}</div>}

      {!cowLoading && !cowErr && cow && (
        <div style={card}>
          <Row label="Id" value={cow.id} />
          <Row label="Ad" value={cow.name} />
          <Row label="IdentityCode" value={cow.identityCode} />
          <Row label="Cinsiyet" value={cow.gender || "-"} />
          <Row label="Sahip" value={cow.ownerName || "-"} />
          <Row label="Doğum" value={formatDate(cow.birthDate)} />
          <Row label="FarmId" value={cow.farmId} />
          <Row label="Çiftlik" value={cow.farm?.name || "-"} />
        </div>
      )}

      {/* ✅ Sekmeler */}
      <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <TabButton active={tab === "milk"} onClick={() => setTab("milk")}>
          🥛 Süt
        </TabButton>
        <TabButton active={tab === "treatment"} onClick={() => setTab("treatment")}>
          💉 Tedavi
        </TabButton>
        <TabButton active={tab === "activity"} onClick={() => setTab("activity")}>
          📅 Aktivite
        </TabButton>

        <div style={{ marginLeft: "auto", opacity: 0.7, fontWeight: 700 }}>
          CowId: {cowId} {loading ? " • Yükleniyor…" : ""}
        </div>
      </div>

      {(msg || err) && (
        <div style={{ marginTop: 12 }}>
          {msg && <div style={{ ...okBox }}>{msg}</div>}
          {err && <div style={{ ...warnBox, marginTop: 10 }}>{err}</div>}
        </div>
      )}

      {/* ✅ İçerik */}
      <div style={{ marginTop: 12 }}>
        {tab === "milk" && (
          <>
            <FormBox title="🥛 Süt Ekle" onSubmit={addMilk}>
              <Field label="Tarih">
                <input type="date" value={milkDate} onChange={(e) => setMilkDate(e.target.value)} style={input} />
              </Field>
              <Field label="Litre">
                <input value={milkLiters} onChange={(e) => setMilkLiters(e.target.value)} style={input} />
              </Field>
              <Field label="Not (opsiyonel)">
                <input value={milkNote} onChange={(e) => setMilkNote(e.target.value)} style={input} />
              </Field>
              <button type="submit" style={primaryBtn}>Ekle</button>
            </FormBox>

            <ListTable
              title="Süt Kayıtları"
              headers={["Id", "Tarih", "Litre", "Not", "İşlem"]}
              emptyText="Bu inek için süt kaydı yok."
              rows={milk.map((m) => ({
                key: m.id,
                cols: [
                  m.id,
                  formatDate(m.date || m.createdAt || m.recordDate),
                  `${Number(m.liters ?? m.litre ?? 0) || 0}`,
                  m.note ?? m.description ?? "-",
                  <button key={`dm-${m.id}`} style={btnSmall} onClick={() => delMilk(m.id)}>Sil</button>,
                ],
              }))}
            />
          </>
        )}

        {tab === "treatment" && (
          <>
            <FormBox title="💉 Tedavi Ekle" onSubmit={addTreatment}>
              <Field label="Tarih">
                <input type="date" value={trDate} onChange={(e) => setTrDate(e.target.value)} style={input} />
              </Field>
              <Field label="Not (zorunlu)">
                <input value={trNote} onChange={(e) => setTrNote(e.target.value)} style={input} placeholder="örn: İğne yapıldı" />
              </Field>
              <button type="submit" style={primaryBtn}>Ekle</button>
            </FormBox>

            <ListTable
              title="Tedaviler"
              headers={["Id", "Tarih", "Tür", "Not", "İşlem"]}
              emptyText="Bu inek için tedavi kaydı yok."
              rows={treatments.map((t) => ({
                key: t.id,
                cols: [
                  t.id,
                  formatDate(t.date || t.startDate),
                  t.type ?? t.description ?? "-",
                  t.note ?? "-",
                  <button key={`dt-${t.id}`} style={btnSmall} onClick={() => delTreatment(t.id)}>Sil</button>,
                ],
              }))}
            />
          </>
        )}

        {tab === "activity" && (
          <>
            <FormBox title="📅 Aktivite Ekle" onSubmit={addActivity}>
              <Field label="Tarih">
                <input type="date" value={actDate} onChange={(e) => setActDate(e.target.value)} style={input} />
              </Field>
              <Field label="Adım (zorunlu)">
                <input value={actSteps} onChange={(e) => setActSteps(e.target.value)} style={input} placeholder="örn: 1200" />
              </Field>
              <Field label="Not (opsiyonel)">
                <input value={actNote} onChange={(e) => setActNote(e.target.value)} style={input} placeholder="örn: merada yürüdü" />
              </Field>
              <button type="submit" style={primaryBtn}>Ekle</button>
            </FormBox>

            <ListTable
              title="Aktiviteler"
              headers={["Id", "Tarih", "Adım", "Not", "İşlem"]}
              emptyText="Bu inek için aktivite kaydı yok."
              rows={activities.map((a) => ({
                key: a.id,
                cols: [
                  a.id,
                  formatDate(a.date),
                  Number(a.stepCount ?? 0) || 0,
                  a.note ?? "-",
                  <button key={`da-${a.id}`} style={btnSmall} onClick={() => delActivity(a.id)}>Sil</button>,
                ],
              }))}
            />
          </>
        )}
      </div>
    </div>
  );
}

/* ----------------- UI Helpers ----------------- */

function FormBox({ title, children, onSubmit }) {
  return (
    <form onSubmit={onSubmit} style={formBox}>
      <div style={{ fontWeight: 900, marginBottom: 10 }}>{title}</div>
      <div style={formGrid}>{children}</div>
    </form>
  );
}

function Field({ label, children }) {
  return (
    <label style={{ display: "grid", gap: 6 }}>
      <span style={{ fontSize: 13, opacity: 0.75, fontWeight: 700 }}>{label}</span>
      {children}
    </label>
  );
}

function TabButton({ active, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        padding: "10px 14px",
        borderRadius: 12,
        border: active ? "1px solid #0f172a" : "1px solid rgba(0,0,0,0.12)",
        background: active ? "#0f172a" : "white",
        color: active ? "white" : "#0f172a",
        fontWeight: 900,
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
}

function ListTable({ title, headers, rows, emptyText }) {
  return (
    <div style={tableWrap}>
      <div style={{ padding: 14, fontWeight: 900, fontSize: 18 }}>{title}</div>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead style={{ background: "#f8fafc" }}>
          <tr>
            {headers.map((h) => (
              <th key={h} style={{ textAlign: "left", padding: 14, fontWeight: 900 }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={headers.length} style={{ padding: 14, opacity: 0.7 }}>
                {emptyText}
              </td>
            </tr>
          ) : (
            rows.map((r) => (
              <tr key={r.key} style={{ borderTop: "1px solid #eef2f7" }}>
                {r.cols.map((c, idx) => (
                  <td key={idx} style={{ padding: 14, verticalAlign: "top" }}>
                    {c}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "180px 1fr",
        gap: 10,
        padding: "10px 0",
        borderTop: "1px solid rgba(0,0,0,0.06)",
      }}
    >
      <div style={{ fontWeight: 900 }}>{label}</div>
      <div>{String(value ?? "-")}</div>
    </div>
  );
}

function formatDate(x) {
  if (!x) return "-";
  const d = new Date(x);
  if (Number.isNaN(d.getTime())) return String(x);
  return d.toLocaleDateString("tr-TR");
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

/* ----------------- Styles ----------------- */

const card = {
  marginTop: 14,
  border: "1px solid rgba(0,0,0,0.08)",
  borderRadius: 16,
  padding: 16,
  background: "white",
};

const warnBox = {
  padding: 14,
  borderRadius: 12,
  background: "#fff7ed",
  border: "1px solid #fdba74",
  color: "#9a3412",
  fontWeight: 800,
};

const okBox = {
  padding: 14,
  borderRadius: 12,
  background: "#ecfdf5",
  border: "1px solid #86efac",
  color: "#065f46",
  fontWeight: 800,
};

const tableWrap = {
  marginTop: 12,
  border: "1px solid #e5e7eb",
  borderRadius: 16,
  overflow: "hidden",
  background: "white",
};

const formBox = {
  marginTop: 12,
  border: "1px solid rgba(0,0,0,0.08)",
  borderRadius: 16,
  padding: 14,
  background: "white",
};

const formGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(220px, 1fr))",
  gap: 12,
  alignItems: "end",
};

const input = {
  padding: "12px 12px",
  borderRadius: 12,
  border: "1px solid #e5e7eb",
  outline: "none",
};

const primaryBtn = {
  padding: "12px 14px",
  borderRadius: 12,
  border: "1px solid #0f172a",
  background: "#0f172a",
  color: "white",
  fontWeight: 900,
  cursor: "pointer",
  height: 46,
};

const btnSmall = {
  padding: "8px 12px",
  borderRadius: 10,
  border: "1px solid rgba(0,0,0,0.15)",
  cursor: "pointer",
  fontWeight: 800,
  background: "white",
};
