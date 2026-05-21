import { useState } from 'react';
import RevealSection from './RevealSection';

function validate(vals) {
  const errs = {};
  if (!vals.name.trim()) errs.name = 'Name is required';
  if (!vals.email.trim()) errs.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(vals.email)) errs.email = 'Enter a valid email';
  if (!vals.message.trim()) errs.message = 'Message is required';
  else if (vals.message.trim().length < 10) errs.message = 'Message must be at least 10 characters';
  return errs;
}

export default function Contact() {
  const [vals, setVals] = useState({ name: '', email: '', message: '' });
  const [errs, setErrs] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setVals(v => ({ ...v, [name]: value }));
    if (errs[name]) setErrs(e => ({ ...e, [name]: '' }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errors = validate(vals);
    if (Object.keys(errors).length) { setErrs(errors); return; }
    setLoading(true);
    try {
      const res = await fetch('https://formspree.io/f/xojpkzkq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: vals.name, email: vals.email, message: vals.message }),
      });
      if (res.ok) {
        setSubmitted(true);
        setVals({ name: '', email: '', message: '' });
      } else {
        setErrs({ message: 'Something went wrong. Please try again.' });
      }
    } catch {
      setErrs({ message: 'Network error. Please try again.' });
    }
    setLoading(false);
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <RevealSection>
          <div className="section-label">Get In Touch</div>
          <h2 className="section-title">Let's work together</h2>
          <div className="gold-line" />
        </RevealSection>
        <div className="contact-grid">
          <RevealSection>
            <div className="contact-info">
              <h3>Open to opportunities</h3>
              <p>Currently exploring new roles and freelance projects. Whether you have a question, an exciting project, or just want to say hi — my inbox is always open.</p>
              {[
                { icon: '✉', label: 'vamshidussa.it@gmail.com' },
                { icon: '📞', label: '+91 82472 40821' },
                { icon: '📍', label: 'Hyderabad, India' },
              ].map(({ icon, label }) => (
                <div key={label} className="contact-item">
                  <div className="contact-icon">{icon}</div>
                  {label}
                </div>
              ))}
            </div>
          </RevealSection>
          <RevealSection style={{ animationDelay: '0.15s' }}>
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input className="form-input" name="name" value={vals.name} onChange={handleChange} placeholder="John Doe" />
                {errs.name && <div className="form-error">{errs.name}</div>}
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input className="form-input" type="email" name="email" value={vals.email} onChange={handleChange} placeholder="john@company.com" />
                {errs.email && <div className="form-error">{errs.email}</div>}
              </div>
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea className="form-input" name="message" value={vals.message} onChange={handleChange} rows="5" placeholder="Tell me about your project or opportunity..." />
                {errs.message && <div className="form-error">{errs.message}</div>}
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
                {loading ? 'Sending...' : 'Send Message →'}
              </button>
              {submitted && <div className="success-msg">✓ Message sent! I'll get back to you within 24 hours.</div>}
            </form>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
