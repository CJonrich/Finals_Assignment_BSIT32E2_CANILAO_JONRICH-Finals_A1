import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    textDecoration: "none",
    color: isActive ? "#04111f" : "#d8e3f2",
    background: isActive ? "linear-gradient(135deg, #7dd3fc, #facc15)" : "transparent",
    border: isActive ? "1px solid transparent" : "1px solid rgba(148, 163, 184, 0.18)",
    fontWeight: 700,
    padding: "10px 16px",
    borderRadius: "999px",
    transition: "all 0.25s ease",
    boxShadow: isActive ? "0 12px 30px rgba(125, 211, 252, 0.25)" : "none",
  });

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        padding: "18px 20px 0",
      }}
    >
      <div
        style={{
          maxWidth: "1180px",
          margin: "0 auto",
          padding: "14px 18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          flexWrap: "wrap",
          background: "rgba(8, 16, 30, 0.72)",
          border: "1px solid rgba(148, 163, 184, 0.18)",
          borderRadius: "24px",
          boxShadow: "0 20px 50px rgba(2, 8, 23, 0.25)",
          backdropFilter: "blur(18px)",
        }}
      >
        <div>
          <p
            style={{
              margin: "0 0 2px",
              fontSize: "0.72rem",
              letterSpacing: "0.26em",
              textTransform: "uppercase",
              color: "#7dd3fc",
            }}
          >
            Portfolio
          </p>
          <div
            style={{
              fontWeight: 800,
              fontSize: "1.05rem",
              color: "#f8fbff",
              letterSpacing: "0.04em",
            }}
          >
            Cris Jonrich S. Canilao
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          <NavLink to="/" style={linkStyle}>
            Home
          </NavLink>
          <NavLink to="/about" style={linkStyle}>
            About
          </NavLink>
          <NavLink to="/contact" style={linkStyle}>
            Contact
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
