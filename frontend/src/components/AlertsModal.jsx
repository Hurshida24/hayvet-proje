import { useMemo, useState } from "react";

export default function AlertsModal({ open, onClose, data, groupOptions }) {
  const [tab, setTab] = useState("erkenUyari");

  const tabs = useMemo(
    () => [
      { key: "yemAlarmi", label: "Yem Alarmı" },
      { key: "erkenUyari", label: "Erken Uyarı" },
      { key: "dusukVerim", label: "Düşük Verim" },
      { key: "ilkKizginlik", label: "İlk Kızgınlık" },
      { key: "tohumlama", label: "Tohumlama" },
      { key: "gebelikKontrolu", label: "Gebelik Kontrolü" },
      { key: "kuruyaCikarma", label: "Kuruya Çıkarma" },
      { key: "buzagilama", label: "Buzağılama" },
    ],
    []
  );

  const rows = Array.isArray(data?.[tab]) ? data[tab] : [];

  if (!open) return null;

  return (
    <div className="modalBackdrop" onMouseDown={onClose}>
      <div className="modalCard" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modalHeader">
          <div className="modalTitle">Dikkat listeleri</div>
          <button className="btnSmall" onClick={onClose}>Kapat</button>
        </div>

        <div className="tabsRow">
          {tabs.map((t) => (
            <button
              key={t.key}
              className={`tabBtn ${tab === t.key ? "active" : ""}`}
              onClick={() => setTab(t.key)}
            >
              {t.label}
              <span className="tabCount">{Array.isArray(data?.[t.key]) ? data[t.key].length : 0}</span>
            </button>
          ))}
        </div>

        <div className="tableWrap">
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: 90 }}>ID</th>
                <th style={{ width: 160 }}>Küpe / Kod</th>
                <th>Ad</th>
                <th>Not</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={4} className="emptyRow">Kayıt yok</td>
                </tr>
              ) : (
                rows.map((r, idx) => (
                  <tr key={`${r.cowId}-${idx}`}>
                    <td>{r.cowId}</td>
                    <td>{r.earTag}</td>
                    <td>{r.name}</td>
                    <td className="noteCell">{r.note}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="modalFooter muted">
          * Bu ekran backend’den /api/alerts/summary ile gelir.
        </div>
      </div>
    </div>
  );
}
