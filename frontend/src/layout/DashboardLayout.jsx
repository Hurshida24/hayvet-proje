import DashboardLayout from "../components/DashboardLayout";
import "../assets/dailyTasks.css";

const items = [
  { title: "Tohumlanmaya Hazır", value: 13, icon: "cow" },
  { title: "Gebelik Kontrolü", value: 1, icon: "search" },
  { title: "Doğumu Yaklaşan", value: 0, icon: "birth" },
  { title: "Kuruya Çıkar", value: 3, icon: "calendar" },
  { title: "Kızgınlık Belirtisi", value: 0, icon: "wifi" },
  { title: "Uzun Süre Boşta", value: 2, icon: "tag" },
  { title: "Senkronizasyon", value: 0, icon: "syringe" },
  { title: "Buzağı Sütten Kesme", value: 0, icon: "cowcalf" },
];

function Icon({ name }) {
  const common = { width: 48, height: 48, viewBox: "0 0 24 24" };

  if (name === "calendar") {
    return (
      <svg {...common} className="tIcon tIconBlue">
        <path d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 1-1Zm13 8H4v10a1 1 0 0 0 1 1h15a1 1 0 0 0 1-1V10ZM5 6a1 1 0 0 0-1 1v1h18V7a1 1 0 0 0-1-1H5Z" />
      </svg>
    );
  }

  if (name === "search") {
    return (
      <svg {...common} className="tIcon tIconBlue">
        <path d="M10.5 3a7.5 7.5 0 1 1 4.7 13.35l3.23 3.22a1 1 0 0 1-1.42 1.42l-3.22-3.23A7.5 7.5 0 0 1 10.5 3Zm0 2a5.5 5.5 0 1 0 0 11a5.5 5.5 0 0 0 0-11Z" />
      </svg>
    );
  }

  if (name === "wifi") {
    return (
      <svg {...common} className="tIcon tIconGray">
        <path d="M12 18.5a1.5 1.5 0 1 1 0 3a1.5 1.5 0 0 1 0-3Zm-7.07-3.07a1 1 0 0 1 1.41 0a8 8 0 0 1 11.32 0a1 1 0 1 1-1.41 1.41a6 6 0 0 0-8.5 0a1 1 0 0 1-1.41-1.41Zm-2.83-2.83a1 1 0 0 1 1.41 0c4.76-4.76 12.48-4.76 17.24 0a1 1 0 0 1-1.41 1.41c-3.98-3.98-10.44-3.98-14.42 0a1 1 0 0 1-1.41-1.41Z" />
      </svg>
    );
  }

  if (name === "syringe") {
    return (
      <svg {...common} className="tIcon tIconGray">
        <path d="M14.7 3.3a1 1 0 0 1 1.41 0l4.59 4.59a1 1 0 0 1 0 1.41l-1.3 1.3l.6.6a1 1 0 1 1-1.41 1.41l-.6-.6l-6.9 6.9V21a1 1 0 0 1-2 0v-2.1l-1.2-1.2H5a1 1 0 1 1 0-2h2.1l6.9-6.9l-.6-.6a1 1 0 0 1 1.41-1.41l.6.6l1.3-1.3l-4.59-4.59a1 1 0 0 1 0-1.41l1.78-1.79Zm2.82 2.83L15.74 7.9l3.17 3.17l1.78-1.77l-3.17-3.17Z" />
      </svg>
    );
  }

  return (
    <svg {...common} className={name === "cow" ? "tIcon tIconBlue" : "tIcon tIconGray"}>
      <path d="M5 10c0-2.2 1.8-4 4-4h6c2.2 0 4 1.8 4 4v1c0 1.1-.9 2-2 2h-1.2l-1.2 2.4c-.2.4-.6.6-1 .6H9.4c-.4 0-.8-.2-1-.6L7.2 13H6c-1.1 0-2-.9-2-2v-1Zm4-2c-1.1 0-2 .9-2 2v1h2.1c.4 0 .8.2 1 .6l1.2 2.4h2.4l1.2-2.4c.2-.4.6-.6 1-.6H17v-1c0-1.1-.9-2-2-2H9Zm-1 10a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1Zm8 0a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1Z" />
    </svg>
  );
}

function StatCard({ title, value, icon, muted, onClick }) {
  return (
    <button className={`tCard ${muted ? "isMuted" : ""}`} type="button" onClick={onClick}>
      <div className="tCardIcon">
        <Icon name={icon} />
      </div>
      <div className="tCardTitle">{title}</div>
      <div className={`tCardValue ${value > 0 ? "isHot" : ""}`}>{value}</div>
    </button>
  );
}

export default function DailyTasksPage() {
  return (
    <DashboardLayout>
      <div className="tWrap">
        {/* Ajanda */}
        <button className="tAgenda" type="button" onClick={() => console.log("Ajanda")}>
          <div className="tAgendaIcon">
            <svg width="52" height="52" viewBox="0 0 24 24" className="tIcon tIconGray">
              <path d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 1-1Zm13 8H4v10a1 1 0 0 0 1 1h15a1 1 0 0 0 1-1V10ZM5 6a1 1 0 0 0-1 1v1h18V7a1 1 0 0 0-1-1H5Z" />
            </svg>
          </div>

          <div className="tAgendaText">
            <div className="tAgendaTitle">Ajanda</div>
          </div>

          <div className="tAgendaValue">0</div>
        </button>

        {/* Grid */}
        <section className="tGrid">
          {items.map((x) => (
            <StatCard
              key={x.title}
              title={x.title}
              value={x.value}
              icon={x.icon}
              muted={x.value === 0}
              onClick={() => console.log(x.title)}
            />
          ))}
        </section>
      </div>
    </DashboardLayout>
  );
}
