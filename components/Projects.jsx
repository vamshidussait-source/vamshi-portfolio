import RevealSection from './RevealSection';
import { PROJECTS } from '../data/portfolio';

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <RevealSection>
          <div className="section-label">Work</div>
          <h2 className="section-title">Featured Projects</h2>
          <div className="gold-line" />
        </RevealSection>
        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <RevealSection key={p.num} style={{ animationDelay: `${i * 0.12}s`, transitionDelay: `${i * 0.08}s` }}>
              <div className="project-card">
                <div className="project-num">{p.num}</div>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.desc}</p>
                <div className="tech-stack">
                  {p.stack.map((t) => <span key={t} className="tech-tag">{t}</span>)}
                </div>
                <div className="project-links">
                  <a href={p.live} className="proj-link primary" target="_blank" rel="noreferrer">Live Demo ↗</a>
                  <a href={p.github} className="proj-link" target="_blank" rel="noreferrer">GitHub</a>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}
