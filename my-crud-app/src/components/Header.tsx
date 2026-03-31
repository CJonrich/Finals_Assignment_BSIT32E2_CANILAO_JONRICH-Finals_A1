type HeaderProps = {
  title: string;
  subtitle: string;
};

export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <header
      style={{
        maxWidth: "1180px",
        margin: "0 auto",
        padding: "54px 20px 12px",
      }}
    >
      <div
        style={{
          padding: "42px clamp(24px, 5vw, 52px)",
          borderRadius: "32px",
          border: "1px solid rgba(148, 163, 184, 0.18)",
          background:
            "radial-gradient(circle at top right, rgba(125, 211, 252, 0.18), transparent 28%), rgba(9, 18, 33, 0.72)",
          boxShadow: "0 30px 70px rgba(2, 8, 23, 0.3)",
          backdropFilter: "blur(18px)",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: "220px",
            height: "220px",
            borderRadius: "999px",
            background: "rgba(245, 158, 11, 0.12)",
            top: "-80px",
            right: "-40px",
            filter: "blur(8px)",
          }}
        />

        <p
          style={{
            position: "relative",
            margin: "0 0 14px",
            color: "#7dd3fc",
            fontWeight: 700,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            fontSize: "0.78rem",
          }}
        >
          Personal Brand Space
        </p>

        <h1
          style={{
            position: "relative",
            fontSize: "clamp(2.4rem, 5vw, 4.8rem)",
            lineHeight: 1,
            letterSpacing: "-0.05em",
            margin: "0 0 16px",
            color: "#f8fbff",
            maxWidth: "11ch",
          }}
        >
          {title}
        </h1>

        <p
          style={{
            position: "relative",
            maxWidth: "720px",
            margin: 0,
            color: "#b6c6db",
            fontSize: "1.05rem",
            lineHeight: 1.8,
          }}
        >
          {subtitle}
        </p>
      </div>
    </header>
  );
}
