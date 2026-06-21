import { useState, useEffect } from 'react';

export default function Nav({ dark, setDark }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const links = [
    ['#about', 'About'],
    ['#experience', 'Experience'],
    ['#projects', 'Projects'],
    ['#contact', 'Contact'],
  ];

  return (
    <nav className={scrolled ? 'scrolled' : ''}>
      <div className="nav-inner">
        <a href="#" className="nav-logo">VD</a>
        <ul className={`nav-links${open ? ' open' : ''}`}>
          {links.map(([href, label]) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)}>{label}</a>
            </li>
          ))}
          <li>
            <a href="#resume" onClick={() => setOpen(false)}>Resume</a>
          </li>
        </ul>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button className="theme-btn" onClick={() => setDark(d => !d)} title="Toggle theme">
            {dark ? '☀' : '◐'}
          </button>
          <button className="hamburger" onClick={() => setOpen(o => !o)}>☰</button>
        </div>
      </div>
    </nav>
  );
}
