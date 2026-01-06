import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sideWrap">
      <div className="brand">
        <div className="brandLogo">H</div>
        <div className="brandText">
          <div className="brandTitle">HAYVET</div>
          <div className="brandSub">Hayvan Takip Sistemi</div>
        </div>
      </div>

      <nav className="menu">
        <NavItem to="/dashboard" label="Gösterge" icon="📊" />
        <NavItem to="/cows" label="Hayvanlar" icon="🐮" />
        <NavItem to="/milk" label="Süt" icon="🥛" />
        <NavItem to="/treatment" label="Tedavi" icon="💉" />
        <NavItem to="/activity" label="Aktivite" icon="🗓️" />
      </nav>

      <div className="sideStatus">
        <div className="statusTitle">Durum</div>
        <div className="statusRow">
          <span className="dot" />
          <div>
            <div className="statusMain">Canlı</div>
            <div className="statusSub">API bağlı</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavItem({ to, label, icon }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => "menuItem" + (isActive ? " active" : "")}
    >
      <span className="menuIcon">{icon}</span>
      <span className="menuLabel">{label}</span>
    </NavLink>
  );
}
