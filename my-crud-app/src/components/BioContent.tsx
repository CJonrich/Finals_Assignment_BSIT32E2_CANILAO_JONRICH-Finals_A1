const cards = [
  {
    title: "Skills I'm Building",
    text: "I am steadily improving in HTML, CSS, JavaScript, React, TypeScript, and cleaner frontend structure.",
  },
  {
    title: "Current Focus",
    text: "Right now, I am focused on responsive design, better interface choices, and stronger React fundamentals.",
  },
  {
    title: "Areas of Interest",
    text: "My interests include web systems, information assurance and security, and future full-stack work.",
  },
  {
    title: "Future Goal",
    text: "My goal is to become a developer who can create useful, thoughtful, and visually polished applications.",
  },
];

export default function BioContent() {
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
            background: "rgba(9, 18, 33, 0.82)",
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
            My Story
          </p>
          <h2
            style={{
              margin: "0 0 16px",
              color: "#f8fbff",
              fontSize: "clamp(1.9rem, 3vw, 2.6rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.04em",
            }}
          >
            Turning classroom learning into creative and practical web work.
          </h2>
          <p style={{ color: "#b6c6db", lineHeight: 1.85 }}>
            I'm <strong style={{ color: "#f8fbff" }}>Cris Jonrich S.</strong>, a
            third-year Information Technology student who enjoys learning how
            websites are designed, developed, and improved. I am especially
            interested in creating web pages that are both functional and
            visually appealing.
          </p>
        </div>

        <div
          style={{
            padding: "30px",
            borderRadius: "28px",
            border: "1px solid rgba(148, 163, 184, 0.18)",
            background:
              "linear-gradient(160deg, rgba(125, 211, 252, 0.14), rgba(9, 18, 33, 0.84))",
            boxShadow: "0 24px 60px rgba(2, 8, 23, 0.3)",
          }}
        >
          <p style={{ color: "#dbe7f5", lineHeight: 1.85 }}>
            My academic journey continues to introduce me to software
            development, information assurance and security, and the discipline
            needed to become a better programmer. I enjoy learning how systems
            work and how thoughtful design can improve the user experience.
          </p>
          <p style={{ color: "#dbe7f5", lineHeight: 1.85 }}>
            What motivates me most is seeing an idea slowly take shape into a
            real project. Every activity, practice file, and finished page
            helps me improve my problem-solving skills and become more
            comfortable with modern web tools.
          </p>
          <p style={{ color: "#dbe7f5", lineHeight: 1.85, marginBottom: 0 }}>
            Beyond coding, I spend time watching tutorials, listening to music,
            exploring new technology, and staying curious about current trends
            in the digital world.
          </p>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "18px",
        }}
      >
        {cards.map((item, index) => (
          <div
            key={item.title}
            style={{
              padding: "24px",
              borderRadius: "24px",
              background:
                index % 2 === 0
                  ? "rgba(9, 18, 33, 0.8)"
                  : "rgba(245, 158, 11, 0.1)",
              border: "1px solid rgba(148, 163, 184, 0.18)",
              boxShadow: "0 18px 40px rgba(2, 8, 23, 0.26)",
            }}
          >
            <h3
              style={{
                margin: "0 0 10px",
                color: "#f8fbff",
                fontSize: "1.08rem",
              }}
            >
              {item.title}
            </h3>
            <p style={{ marginBottom: 0, color: "#bfd0e4", lineHeight: 1.8 }}>
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
