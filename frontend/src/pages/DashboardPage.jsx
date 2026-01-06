import "../assets/dashboardHome.css";

export default function DashboardPage() {
  return (
    <div className="homeBg">
      <div className="phone">
        {/* Top image header */}
        <div className="hero">
          <button className="heroBtn left" type="button" aria-label="back">
            ‹
          </button>

          <div className="heroTitle">Ana Sayfa</div>

          <div className="heroRight">
            <button className="avatar" type="button" aria-label="profile">
              <span className="avatarDot" />
            </button>
            <button className="heroBtn" type="button" aria-label="more">
              ⋯
            </button>
          </div>
        </div>

        {/* White content area */}
        <div className="sheet">
          {/* Stats card (2x2) */}
          <div className="statsCard">
            <div className="statsGrid">
              <div className="statBox">
                <div className="statTop">
                  <div className="statNum">85</div>
                </div>
                <div className="statLink">Sağmal İnek</div>
              </div>

              <div className="statBox">
                <div className="statTop">
                  <div className="statNum">24,8</div>
                  <div className="statUnit">L</div>
                </div>
                <div className="statRightSub">Bugün</div>
              </div>

              <div className="statBox">
                <div className="statLabel">Kızgın inekler</div>
                <div className="statTop">
                  <div className="statNum">3</div>
                </div>
                <div className="statLink">Kızgın</div>
              </div>

              <div className="statBox">
                <div className="statLabel">Sağlık Uyarıları</div>
                <div className="statRowBottom">
                  <div>
                    <div className="statTop">
                      <div className="statNum warn">2</div>
                    </div>
                    <div className="statLink">Uyarı</div>
                  </div>

                  <div className="warnBadge" title="Uyarı">!</div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick buttons */}
          <div className="quickCard">
            <div className="quickGrid">
              <button className="quickBtn" type="button">
                <div className="qIcon">🐄</div>
                <div className="qText">İnekler</div>
              </button>
              <button className="quickBtn" type="button">
                <div className="qIcon">🥛</div>
                <div className="qText">Sağım</div>
              </button>
              <button className="quickBtn" type="button">
                <div className="qIcon">🐮</div>
                <div className="qText">Üreme</div>
              </button>
              <button className="quickBtn" type="button">
                <div className="qIcon plus">＋</div>
                <div className="qText">Sağlık</div>
              </button>
            </div>
          </div>

          {/* Last statuses */}
          <div className="lastCard">
            <div className="lastTitle">Son Durumlar</div>

            <div className="lastItem">
              <div className="cowAvatar">🐮</div>
              <div className="lastMid">
                <div className="lastName">456 Bella</div>
                <div className="lastDesc link">Kızgınlık Tespit Edildi</div>
              </div>
              <div className="lastTime">Bugün</div>
            </div>

            <div className="divider" />

            <div className="lastItem">
              <div className="cowAvatar">🐮</div>
              <div className="lastMid">
                <div className="lastName">378 Karakız</div>
                <div className="lastDesc">Yüksek Ateş Tespit Edildi</div>
              </div>
              <div className="lastTime">Dün</div>
            </div>
          </div>

          {/* Bottom blue bar */}
          <div className="bottomBar">
            <button className="bottomBack" type="button" aria-label="back">
              ‹
            </button>
            <div className="bottomTitle">Sağım Verileri</div>
          </div>
        </div>
      </div>
    </div>
  );
}
