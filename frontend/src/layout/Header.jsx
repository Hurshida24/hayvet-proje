export default function Header() {
  return (
    <header className="dbHeader">
      <div className="dbSearch">
        <span className="dbSearchIcon">🔎</span>
        <input className="dbSearchInput" placeholder="Ara: küpe / isim / kayıt..." />
      </div>

      <div className="dbHeaderRight">
        <button className="dbIconBtn" title="Bildirim">🔔</button>
        <button className="dbIconBtn" title="Kullanıcı">👤</button>

        <div className="dbUser">
          <div className="dbAvatar">🙂</div>
          <div className="dbUserMeta">
            <div className="dbUserName">Admin</div>
            <div className="dbUserRole">Yönetici</div>
          </div>
          <div className="dbCaret">▾</div>
        </div>
      </div>
    </header>
  );
}
