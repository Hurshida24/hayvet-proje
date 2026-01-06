import Navbar from "./Navbar";

export default function Layout({ title, subtitle, desc, children }) {
  return (
    <div className="appShell">
      <Navbar />
      <main className="container">
        <div className="pageHead">
          <h1 className="pageTitle">{title}</h1>
          {(subtitle || desc) ? (
            <div className="pageSub">{subtitle ?? desc}</div>
          ) : null}
        </div>
        {children}
      </main>
    </div>
  );
}
