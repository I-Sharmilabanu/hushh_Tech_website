import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#0a0a0a",
      color: "#ffffff",
      textAlign: "center",
      padding: "2rem"
    }}>
      <h1 style={{ fontSize: "8rem", margin: 0, color: "#6366f1" }}>404</h1>
      <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Page Not Found</h2>
      <p style={{ color: "#888", marginBottom: "2rem" }}>
        The page you are looking for does not exist or has been moved.
      </p>
      <Link to="/" style={{
        backgroundColor: "#6366f1",
        color: "#ffffff",
        padding: "0.75rem 2rem",
        borderRadius: "8px",
        textDecoration: "none",
        fontWeight: "bold"
      }}>
        ← Back to Home
      </Link>
    </div>
  );
}