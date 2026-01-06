export default function MilkTable() {
  const rows = [
    { tag: "RFID-90015", cow: "Poyraz", liter: "12 L", date: "01.03.2024" },
    { tag: "RFID-90020", cow: "Ala", liter: "10 L", date: "01.03.2024" },
    { tag: "RFID-90018", cow: "Efsane", liter: "9 L", date: "29.02.2024" },
  ];

  return (
    <div className="table">
      <div className="tr th">
        <div>Küpe</div>
        <div>İnek Adı</div>
        <div>Litre</div>
        <div>Tarih</div>
      </div>

      {rows.map((r, i) => (
        <div className="tr" key={i}>
          <div className="tagCell">
            <span className="check">✓</span> {r.tag}
          </div>
          <div>{r.cow}</div>
          <div>{r.liter}</div>
          <div>{r.date}</div>
        </div>
      ))}
    </div>
  );
}
