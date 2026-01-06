export default function AlertsList() {
  const rows = [
    { icon: "🐮", name: "Ala", msg: "İlk kızgınlık", type: "ok" },
    { icon: "⚠️", name: "Nazlı", msg: "Erken uyarı, dikkat", type: "warn" },
    { icon: "🐢", name: "Efsane", msg: "Yem alarmı", type: "info" },
  ];

  return (
    <div className="list">
      {rows.map((r, i) => (
        <div className="listRow" key={i}>
          <div className={"badge " + r.type}>{r.icon}</div>
          <div className="listMain">{r.name}</div>
          <div className="listSub">{r.msg}</div>
        </div>
      ))}
    </div>
  );
}
