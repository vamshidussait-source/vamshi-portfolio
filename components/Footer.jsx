export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-social">
          {[
            { href: 'https://www.linkedin.com/in/vamshi-dussa-30699a3b2/', label: 'in' },
            { href: 'https://github.com/vamshidussait-source', label: 'gh' },
            { href: 'mailto:vamshidussa.it@gmail.com', label: '✉' },
          ].map(({ href, label }) => (
            <a key={label} href={href} className="social-link" target="_blank" rel="noreferrer"
              style={{ fontFamily: label === '✉' ? undefined : 'monospace', fontWeight: 700, fontSize: 14 }}>
              {label}
            </a>
          ))}
        </div>
        <p className="footer-copy">
          Designed & built by <span style={{ color: 'var(--accent)' }}>Vamshi Dussa</span> · © {new Date().getFullYear()} · All rights reserved
        </p>
      </div>
    </footer>
  );
}
