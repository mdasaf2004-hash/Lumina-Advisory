export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid #BEBEBE",
        padding: "48px 24px",
        textAlign: "center",
      }}
    >
      <div className="container">
        <div style={{ fontSize: "1.5rem", fontWeight: 400, fontFamily: '"Lilita One", sans-serif', marginBottom: 16 }}>
          Lumina<span style={{ color: "#3A9E46" }}>Advisory</span>
        </div>
        <p style={{ color: "#71776D", fontSize: "0.9rem", marginBottom: 24 }}>
          &copy; {new Date().getFullYear()} This is NOT AI generated :3
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 24, color: "#BEBEBE", fontSize: "0.85rem" }}>
          <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Privacy Policy</a>
          <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Terms of Service</a>
          <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}
