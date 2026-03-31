export default function Footer() {
  return (
    <footer
      style={{
        padding: "0 20px 28px",
      }}
    >
      <div
        style={{
          maxWidth: "1180px",
          margin: "0 auto",
          padding: "28px 24px",
          borderRadius: "28px",
          border: "1px solid rgba(148, 163, 184, 0.18)",
          background: "rgba(8, 16, 30, 0.74)",
          boxShadow: "0 24px 60px rgba(2, 8, 23, 0.28)",
          textAlign: "center",
        }}
      >
        <p
          style={{
            margin: "0 0 8px",
            color: "#f8fbff",
            fontWeight: 700,
            letterSpacing: "0.05em",
          }}
        >
          Thanks for visiting my creative portfolio space.
        </p>
        <p
          style={{
            margin: 0,
            color: "#9fb1c9",
            lineHeight: 1.7,
          }}
        >
          Copyright 2026 Cris Jonrich S. Canilao. Built with React and TypeScript.
        </p>
      </div>
    </footer>
  );
}
