import { Link } from "react-router-dom";

function Unauthorized() {
  const styles = {
    page: {
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
      padding: "24px",
      background: "linear-gradient(135deg, #eff6ff 0%, #f8fafc 100%)",
      fontFamily: "Inter, Arial, Helvetica, sans-serif",
    },
    card: {
      width: "100%",
      maxWidth: "480px",
      padding: "34px",
      borderRadius: "24px",
      background: "rgba(255,255,255,0.96)",
      border: "1px solid #e2e8f0",
      boxShadow: "0 24px 60px rgba(15, 23, 42, 0.10)",
      textAlign: "center",
    },
    badge: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 58,
      height: 58,
      borderRadius: 18,
      background: "linear-gradient(135deg, #2563eb, #4f46e5)",
      color: "#fff",
      fontSize: 24,
      fontWeight: 800,
      marginBottom: 16,
    },
    title: {
      margin: "0 0 8px",
      color: "#0f172a",
      fontSize: "28px",
      fontWeight: 800,
    },
    text: {
      margin: 0,
      color: "#64748b",
      fontSize: 15,
      lineHeight: 1.7,
    },
    link: {
      display: "inline-flex",
      marginTop: 20,
      padding: "11px 16px",
      borderRadius: 999,
      background: "linear-gradient(135deg, #2563eb, #4f46e5)",
      color: "#ffffff",
      textDecoration: "none",
      fontWeight: 700,
      boxShadow: "0 12px 24px rgba(37, 99, 235, 0.2)",
    },
  };

  return (
    <main style={styles.page}>
      <section style={styles.card}>
        <div style={styles.badge}>!</div>
        <h1 style={styles.title}>Access denied</h1>
        <p style={styles.text}>
          You do not have permission to open this page. Please sign in with an account that has the right role.
        </p>
        <Link to="/login" style={styles.link}>
          Go to Login
        </Link>
      </section>
    </main>
  );
}

export default Unauthorized;