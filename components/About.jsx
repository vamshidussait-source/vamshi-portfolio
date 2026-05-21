import RevealSection from './RevealSection';
import { SKILLS } from '../data/portfolio';

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <RevealSection>
          <div className="section-label">About Me</div>
          <h2 className="section-title">Passionate about<br />frontend craft</h2>
          <div className="gold-line" />
        </RevealSection>
        <div className="about-grid">
          <RevealSection>
            <div className="about-text">
              <p>Frontend React Developer with <strong>2.6 years of experience</strong> building scalable and secure web applications in the <strong>banking domain</strong>. I specialize in developing responsive user interfaces with a strong focus on performance and maintainability.</p>
              <p>At Infosys, I worked on complex client onboarding systems for Swiss banking — handling dynamic forms, multi-step validation workflows, and real-time API integrations. I thrive in Agile environments and care deeply about <strong>clean, reusable architecture</strong>.</p>
              <p>My passion lies in turning complex business requirements into intuitive, performant experiences that users love and developers enjoy maintaining.</p>
              <div style={{ marginTop: '32px' }}>
                <div className="section-label" style={{ marginBottom: '16px' }}>Core Skills</div>
                <div className="skills-grid">
                  {SKILLS.map((s) => (
                    <div key={s.label} className="skill-chip">
                      <span className="skill-dot" />
                      {s.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealSection>
          <RevealSection style={{ animationDelay: '0.15s' }}>
            <div className="exp-card">
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <div style={{ width: '100px', height: '100px', borderRadius: '50%', overflow: 'hidden', border: '2px solid var(--accent)', margin: '0 auto' }}>
                  <img
                    src="/profile.jpg"
                    alt="Vamshi"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
                    onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.style.background = 'var(--card)'; }}
                  />
                </div>
                <div style={{ marginTop: '10px', fontSize: '15px', fontWeight: 500, color: 'var(--text)' }}>Vamshi Dussa</div>
                <div style={{ fontSize: '12px', color: 'var(--accent)', letterSpacing: '1px', textTransform: 'uppercase' }}>Frontend Developer</div>
              </div>
              <div className="section-label">Snapshot</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '8px' }}>
                {[
                  { icon: '🏢', label: 'Company', val: 'Infosys' },
                  { icon: '📍', label: 'Location', val: 'Hyderabad, India' },
                  { icon: '🎓', label: 'Education', val: 'MCA — JB Institute of Technology' },
                  { icon: '💼', label: 'Domain', val: 'Banking & Fintech' },
                  { icon: '🚀', label: 'Focus', val: 'Performance Optimization' },
                  { icon: '🤝', label: 'Work Style', val: 'Agile / Scrum' },
                ].map(({ icon, label, val }) => (
                  <div key={label} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: '20px', flexShrink: 0, marginTop: '2px' }}>{icon}</span>
                    <div>
                      <div style={{ fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '2px' }}>{label}</div>
                      <div style={{ fontSize: '15px', color: 'var(--text)', fontWeight: 500 }}>{val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
