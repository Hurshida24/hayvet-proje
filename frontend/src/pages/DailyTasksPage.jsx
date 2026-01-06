import "../assets/dailyTasks.css";
export default function DailyTasksPage() {
  const items = [
    { label: "Ajanda", count: 0, icon: "📅", muted: true },
    { label: "Tohumlanmaya Hazır", count: 13, icon: "🐄", danger: true },
    { label: "Gebelik Kontrolü", count: 1, icon: "🔎", danger: true },
    { label: "Doğumu Yaklaşan", count: 0, icon: "🐄", muted: true },
    { label: "Kuruya Çıkar", count: 3, icon: "📆", danger: true },
    { label: "Kızgınlık Belirtisi", count: 0, icon: "📡", muted: true },
    { label: "Uzun Süre Boşta", count: 2, icon: "🐄", danger: true },
    { label: "Senkronizasyon", count: 0, icon: "💉", muted: true },
    { label: "Buzağı Sütten Kesme", count: 0, icon: "🐄", muted: true },
  ];

  return (
    <div className="dtWrap">
      {/* TOP BAR */}
      <header className="dtTop">
        <button className="dtHamburger" aria-label="Menü">☰</button>
        <div className="dtTitle">Günlük İşler</div>
        <div className="dtRight" />
      </header>

      {/* GRID */}
      <main className="dtGrid">
        {items.map((x) => (
          <button key={x.label} className={`dtCard ${x.muted ? "isMuted" : ""}`} type="button">
            <div className="dtIcon">{x.icon}</div>
            <div className="dtLabel">{x.label}</div>
            <div className={`dtCount ${x.danger && x.count ? "isDanger" : ""}`}>
              {x.count}
            </div>
          </button>
        ))}
      </main>

      {/* BOTTOM NAV (istersen) */}
      <nav className="dtBottom">
        <button className="dtNavBtn">Anasayfa</button>
        <button className="dtNavBtn isActive">Günlük İş…</button>
        <button className="dtNavBtn">Raporlar</button>
        <button className="dtNavBtn">Bize Yazın</button>
        <button className="dtNavBtn">Profil</button>
      </nav>
    </div>
  );
}
