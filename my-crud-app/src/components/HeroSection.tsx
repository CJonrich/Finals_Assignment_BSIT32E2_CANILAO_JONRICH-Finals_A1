import { Link } from "react-router-dom";

const chips = ["React", "TypeScript", "UI Design", "Web Projects"];

const stats = [
  { label: "Focus", value: "Interface Design" },
  { label: "Goal", value: "Real-World Projects" },
  { label: "Mindset", value: "Curious Builder" },
];

export default function HeroSection() {
  return (
    <section
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "26px",
        alignItems: "stretch",
      }}
    >
      <div
        style={{
          padding: "34px clamp(24px, 4vw, 38px)",
          borderRadius: "30px",
          border: "1px solid rgba(148, 163, 184, 0.18)",
          background:
            "linear-gradient(160deg, rgba(9, 18, 33, 0.92), rgba(15, 39, 68, 0.76))",
          boxShadow: "0 28px 65px rgba(2, 8, 23, 0.34)",
        }}
      >
        <p
          style={{
            color: "#7dd3fc",
            fontWeight: 700,
            marginBottom: "14px",
            textTransform: "uppercase",
            letterSpacing: "0.18em",
            fontSize: "0.82rem",
          }}
        >
          Hello, I&apos;m Cris Jonrich S. Canilao
        </p>

        <h2
          style={{
            fontSize: "clamp(2rem, 4vw, 3.7rem)",
            lineHeight: 1.04,
            margin: "0 0 18px",
            color: "#f8fbff",
            letterSpacing: "-0.05em",
            maxWidth: "10ch",
          }}
        >
          Creating digital experiences that are simple, modern, and memorable.
        </h2>

        <p
          style={{
            color: "#b6c6db",
            lineHeight: 1.9,
            fontSize: "1rem",
            marginBottom: "24px",
            maxWidth: "620px",
          }}
        >
          I am a student developer who enjoys shaping ideas into websites that
          feel organized, engaging, and easy to use. This portfolio reflects
          the way I am growing as a learner while exploring design,
          development, and creative problem-solving.
        </p>

        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            marginBottom: "26px",
          }}
        >
          {chips.map((chip) => (
            <span
              key={chip}
              style={{
                padding: "9px 14px",
                borderRadius: "999px",
                background: "rgba(148, 163, 184, 0.12)",
                border: "1px solid rgba(148, 163, 184, 0.18)",
                color: "#d8e3f2",
                fontSize: "0.92rem",
              }}
            >
              {chip}
            </span>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <Link
            to="/about"
            style={{
              textDecoration: "none",
              background: "linear-gradient(135deg, #7dd3fc, #facc15)",
              color: "#04111f",
              padding: "13px 20px",
              borderRadius: "14px",
              fontWeight: 800,
              boxShadow: "0 14px 30px rgba(125, 211, 252, 0.25)",
            }}
          >
            Explore My Story
          </Link>

          <Link
            to="/contact"
            style={{
              textDecoration: "none",
              backgroundColor: "rgba(255, 255, 255, 0.03)",
              color: "#f8fbff",
              border: "1px solid rgba(148, 163, 184, 0.22)",
              padding: "13px 20px",
              borderRadius: "14px",
              fontWeight: 700,
            }}
          >
            Let&apos;s Connect
          </Link>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gap: "20px",
        }}
      >
        <div
          style={{
            padding: "28px",
            borderRadius: "30px",
            border: "1px solid rgba(148, 163, 184, 0.18)",
            background:
              "radial-gradient(circle at top left, rgba(125, 211, 252, 0.18), transparent 30%), rgba(9, 18, 33, 0.82)",
            boxShadow: "0 24px 60px rgba(2, 8, 23, 0.32)",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
              gap: "14px",
            }}
          >
            {stats.map((item) => (
              <div
                key={item.label}
                style={{
                  padding: "18px",
                  borderRadius: "20px",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(148, 163, 184, 0.16)",
                }}
              >
                <p
                  style={{
                    margin: "0 0 8px",
                    color: "#7dd3fc",
                    textTransform: "uppercase",
                    letterSpacing: "0.14em",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                  }}
                >
                  {item.label}
                </p>
                <p
                  style={{
                    margin: 0,
                    color: "#f8fbff",
                    fontSize: "1rem",
                    lineHeight: 1.5,
                    fontWeight: 700,
                  }}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            padding: "28px",
            borderRadius: "30px",
            border: "1px solid rgba(148, 163, 184, 0.18)",
            background:
              "linear-gradient(160deg, rgba(245, 158, 11, 0.12), rgba(9, 18, 33, 0.84))",
            boxShadow: "0 24px 60px rgba(2, 8, 23, 0.32)",
          }}
        >
          <p
            style={{
              margin: "0 0 12px",
              color: "#facc15",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.16em",
              fontSize: "0.75rem",
            }}
          >
            Quick Snapshot
          </p>
          <h3
            style={{
              margin: "0 0 12px",
              color: "#f8fbff",
              fontSize: "1.45rem",
            }}
          >
            Learning step by step while building a style of my own.
          </h3>
          <p
            style={{
              margin: "0 0 18px",
              color: "#c9d6e6",
              lineHeight: 1.8,
            }}
          >
            I like creating layouts that look clean on screen, feel smooth to
            use, and present information in a way that feels confident and
            clear.
          </p>
          <div
            style={{
              display: "grid",
              gap: "12px",
            }}
          >
            {[
              "Improving my skills in React, routing, and component-based development.",
              "Exploring how design and code can work together in a more creative way.",
              "Building confidence through practice, experiments, and continuous learning.",
            ].map((line) => (
              <div
                key={line}
                style={{
                  padding: "14px 16px",
                  borderRadius: "16px",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(148, 163, 184, 0.16)",
                  color: "#dbe7f5",
                  lineHeight: 1.7,
                }}
              >
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
