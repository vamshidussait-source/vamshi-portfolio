import RevealSection from './RevealSection';

export default function Resume() {
  return (
    <section id="resume" className="resume-section">
      <div className="container">
        <RevealSection>
          <div className="resume-card">
            <div className="resume-icon">📄</div>
            <div>
              <h3 style={{ marginBottom: '8px' }}>Download Resume</h3>
              <p className="resume-text">Get a copy of my full resume with detailed experience, skills, and education.</p>
            </div>
            <a href="/Vamshi_Dussa_Resume.pdf" download="Vamshi_Dussa_Resume.pdf" className="btn-primary">
              Download PDF ↓
            </a>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
