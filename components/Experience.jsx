import RevealSection from "./RevealSection";

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <RevealSection>
          <div className="section-label">Work History</div>
          <h2 className="section-title">Experience</h2>
          <div className="gold-line" />
        </RevealSection>
        <RevealSection>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-date">June 2022 — October 2024</div>
              <div className="timeline-company">Infosys · Hyderabad, India</div>
              <h3 className="timeline-role">Frontend Developer</h3>
              <div className="exp-card" style={{ marginBottom: "20px" }}>
                <div
                  style={{
                    fontSize: "13px",
                    color: "var(--accent)",
                    fontWeight: 500,
                    marginBottom: "10px",
                  }}
                >
                  Project: Banking Web Portal — Client Onboarding
                </div>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--muted)",
                    lineHeight: 1.8,
                    marginBottom: "16px",
                  }}
                >
                  Developed a client onboarding web portal for a Swiss banking
                  system to support account opening and insurance policy
                  enrollment across multiple banking segments. The application
                  featured highly dynamic, configurable forms with complex
                  business validations and conditional workflows.
                </p>
                <ul className="timeline-desc" style={{ paddingLeft: "18px" }}>
                  <li>
                    Built reusable dynamic form components using React and
                    managed global state with Redux
                  </li>
                  <li>
                    Implemented robust form handling with Formik and
                    schema-based validations using Yup
                  </li>
                  <li>
                    Designed scalable validation logic for regulatory
                    requirements and multi-step onboarding flows
                  </li>
                  <li>
                    Integrated RESTful APIs and handled async data with Axios;
                    optimized with memoization
                  </li>
                  <li>
                    Implemented responsive UI using Material UI and Tailwind CSS
                    across different banking modules
                  </li>
                  <li>
                    Worked in Agile/Scrum environment — sprint planning, daily
                    stand-ups, pull request reviews
                  </li>
                </ul>
                <div className="resp-chips">
                  {[
                    "React.js",
                    "TypeScript",
                    "Next.Js",
                    "Redux",
                    "Formik",
                    "Yup",
                    "Material UI",
                    "REST APIs",
                    "Git",
                    "Agile",
                  ].map((t) => (
                    <span key={t} className="resp-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
