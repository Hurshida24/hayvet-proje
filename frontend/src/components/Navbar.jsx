import { NavLink } from "react-router-dom";

function Btn({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        "navBtn" + (isActive ? " navBtnActive" : "")
      }
      end={to === "/dashboard"}   // dashboard aktifliği düzgün olsun
    >
      {children}
    </NavLink>
  );
}

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navInner">
        <div className="brand">HAYVET</div>

        <nav className="navLinks">
          <Btn to="/dashboard">Gösterge Paneli</Btn>
          <Btn to="/cows">Hayvanlar</Btn>
          <Btn to="/milk">Süt</Btn>
          <Btn to="/treatment">Tedavi</Btn>
          <Btn to="/treatment-history">Tedavi Geçmişi</Btn>
          <Btn to="/activity">Aktivite</Btn>
        </nav>
      </div>
    </header>
  );
}
