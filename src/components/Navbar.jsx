export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        <div style={styles.brand}>Mini Project 1</div>
        <div style={styles.links}>
          <span style={styles.link}>User List</span>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    position: "sticky",
    top: 0,
    borderBottom: "1px solid #e5e7eb",
    background: "white",
  },
  inner: {
    maxWidth: 900,
    margin: "0 auto",
    padding: "12px 16px",
    display: "flex",
    justifyContent: "space-between",
  },
  brand: { fontWeight: 800 },
  link: { color: "#6b7280", fontSize: 14 },
};
