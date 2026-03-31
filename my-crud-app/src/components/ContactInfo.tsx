const contacts = [
  { title: "Email", value: "crisjonrich@gmail.com" },
  { title: "Phone", value: "099-349-87886" },
  { title: "Location", value: "San Pedro, Laguna, Philippines" },
];

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/CJonrich",
    bg: "linear-gradient(135deg, #0f172a, #1e293b)",
    icon: (
      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.012-1.23-.017-2.23-3.338.725-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.082-.729.082-.729 1.205.085 1.838 1.236 1.838 1.236 1.07 1.832 2.807 1.303 3.492.996.108-.775.418-1.303.76-1.603-2.665-.305-5.466-1.332-5.466-5.932 0-1.31.468-2.382 1.236-3.222-.124-.303-.536-1.526.116-3.176 0 0 1.008-.322 3.3 1.23a11.49 11.49 0 0 1 3.006-.404c1.02.005 2.047.138 3.006.404 2.292-1.552 3.3-1.23 3.3-1.23.652 1.65.24 2.873.116 3.176.768.84 1.236 1.912 1.236 3.222 0 4.61-2.804 5.625-5.475 5.922.43.372.823 1.102.823 2.222 0 1.606-.015 2.898-.015 3.293 0 .321.216.694.825.576C20.565 21.796 24 17.298 24 12c0-6.63-5.37-12-12-12Z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/jonrichcanilao",
    bg: "linear-gradient(135deg, #1877f2, #38bdf8)",
    icon: (
      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
        <path d="M22 12.07C22 6.49 17.52 2 12 2S2 6.49 2 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H8.1v-2.9h2.34V9.41c0-2.31 1.38-3.59 3.5-3.59.99 0 2.02.18 2.02.18v2.22h-1.14c-1.12 0-1.47.7-1.47 1.42v1.71h2.5l-.4 2.9h-2.1V22c4.78-.75 8.44-4.91 8.44-9.93Z" />
      </svg>
    ),
  },
  {
    label: "Gmail",
    href: "mailto:crisjonrich@gmail.com",
    bg: "linear-gradient(135deg, #ef4444, #f59e0b)",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24">
        <path fill="white" d="M12 13.065L0 6V18h24V6l-12 7.065Z" />
        <path fill="white" d="M12 10.935L24 4H0l12 6.935Z" />
      </svg>
    ),
  },
];

export default function ContactInfo() {
  return (
    <section
      style={{
        display: "grid",
        gap: "24px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "24px",
        }}
      >
        <div
          style={{
            padding: "30px",
            borderRadius: "28px",
            border: "1px solid rgba(148, 163, 184, 0.18)",
            background:
              "radial-gradient(circle at top right, rgba(125, 211, 252, 0.18), transparent 28%), rgba(9, 18, 33, 0.82)",
            boxShadow: "0 24px 60px rgba(2, 8, 23, 0.3)",
          }}
        >
          <p
            style={{
              margin: "0 0 12px",
              color: "#7dd3fc",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.16em",
              fontSize: "0.76rem",
            }}
          >
            Let's Connect
          </p>
          <h2
            style={{
              margin: "0 0 12px",
              color: "#f8fbff",
              fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
              lineHeight: 1.12,
              letterSpacing: "-0.04em",
              maxWidth: "12ch",
            }}
          >
            Ready to connect, collaborate, and share ideas.
          </h2>

          <p style={{ color: "#b6c6db", lineHeight: 1.85, marginBottom: 0 }}>
            I appreciate you taking the time to visit my portfolio. If you want
            to talk about web development, student projects, creative ideas, or
            possible opportunities, you can contact me through the details
            below.
          </p>
        </div>

        <div
          style={{
            padding: "30px",
            borderRadius: "28px",
            border: "1px solid rgba(148, 163, 184, 0.18)",
            background:
              "linear-gradient(160deg, rgba(245, 158, 11, 0.14), rgba(9, 18, 33, 0.84))",
            boxShadow: "0 24px 60px rgba(2, 8, 23, 0.3)",
            display: "grid",
            alignContent: "start",
            gap: "16px",
          }}
        >
          <div
            style={{
              padding: "16px 18px",
              borderRadius: "18px",
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(148, 163, 184, 0.16)",
            }}
          >
            <p style={{ margin: "0 0 6px", color: "#facc15", fontWeight: 700 }}>
              Best for
            </p>
            <p style={{ margin: 0, color: "#e7eef8", lineHeight: 1.7 }}>
              Project discussions, student connections, and portfolio feedback.
            </p>
          </div>
          <div
            style={{
              padding: "16px 18px",
              borderRadius: "18px",
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(148, 163, 184, 0.16)",
            }}
          >
            <p style={{ margin: "0 0 6px", color: "#facc15", fontWeight: 700 }}>
              Response style
            </p>
            <p style={{ margin: 0, color: "#e7eef8", lineHeight: 1.7 }}>
              Friendly, respectful, and always willing to learn from new conversations.
            </p>
          </div>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "18px",
        }}
      >
        {contacts.map((item) => (
          <div
            key={item.title}
            style={{
              padding: "24px",
              borderRadius: "24px",
              background: "rgba(9, 18, 33, 0.8)",
              border: "1px solid rgba(148, 163, 184, 0.18)",
              boxShadow: "0 18px 40px rgba(2, 8, 23, 0.24)",
            }}
          >
            <p
              style={{
                margin: "0 0 8px",
                color: "#7dd3fc",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                fontSize: "0.72rem",
              }}
            >
              {item.title}
            </p>
            <p style={{ margin: 0, color: "#f8fbff", lineHeight: 1.7 }}>
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div
        style={{
          padding: "24px",
          borderRadius: "28px",
          background: "rgba(9, 18, 33, 0.8)",
          border: "1px solid rgba(148, 163, 184, 0.18)",
          boxShadow: "0 24px 60px rgba(2, 8, 23, 0.28)",
        }}
      >
        <h3 style={{ marginTop: 0, marginBottom: "14px", color: "#f8fbff" }}>
          Connect With Me
        </h3>

        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          {socials.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                textDecoration: "none",
                background: item.bg,
                color: "#ffffff",
                padding: "12px 16px",
                borderRadius: "14px",
                fontWeight: 700,
                boxShadow: "0 14px 28px rgba(2, 8, 23, 0.25)",
              }}
            >
              {item.icon}
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
