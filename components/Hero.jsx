import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" />
      <div className="hero-grid" />
      <div className="container hero-content">
        <div className="fade-up">
          <div className="hero-tag">
            <span />
            &nbsp;Open to New Opportunities
          </div>
        </div>
        <h1 className="fade-up delay-1">
          Vamshi
          <br />
          <em>Dussa</em>
        </h1>
        <p className="hero-sub fade-up delay-2">
          2.6 years building{" "}
          <strong style={{ color: "var(--text)" }}>
            production-grade React apps
          </strong>{" "}
          for Swiss banking systems — turning complex requirements into clean,
          performant, and user-centric interfaces.
        </p>
        <div className="hero-btns fade-up delay-3">
          <a href="#projects" className="btn-primary">
            View Projects →
          </a>
          <a href="#contact" className="btn-outline">
            Contact Me
          </a>
        </div>
        <div className="hero-stats fade-up delay-4">
          {[
            ["2.6+", "Years Exp"],
            ["1", "Major Project"],
            ["2", "Personal Projects"],
            ["8+", "Technologies"],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="stat-num">{n}</div>
              <div className="stat-label">{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="hero-float">
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <div
            style={{
              width: "200px",
              height: "200px",
              borderRadius: "50%",
              overflow: "hidden",
              border: "3px solid var(--accent)",
              margin: "0 auto",
              boxShadow: "0 0 40px rgba(200,169,110,0.25)",
              animation: "borderGlow 3s ease-in-out infinite",
            }}
          >
            <img
              src="/profile.jpg"
              alt="Vamshi Dussa"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center top",
              }}
              onError={(e) => {
                e.target.style.display = "none";
                e.target.parentElement.style.background = "var(--card)";
              }}
            />
          </div>
        </div>
        {[
          ["⚛️", "React.js"],
          ["🏦", "Banking"],
          ["⚡", "Performance"],
        ].map(([icon, text]) => (
          <div className="hero-badge" key={text}>
            <div className="badge-icon">{icon}</div>
            <div className="badge-text">{text}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
