import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { RippleButton } from '../components/RippleButton';
import { ArrowRightSvg } from '../components/SvgIcons';
import './ContactPage.css';

const INTERESTS = [
  'AI Adoption & Behaviour Change',
  'AI Product / Prototype',
  'Product Strategy & Design',
  'Enterprise Product Experience',
  'Design Leadership',
  'Something else',
];

export const ContactPage: React.FC = () => {
  const [selectedInterest, setSelectedInterest] = useState<string>(INTERESTS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const isNameValid = name.trim().length > 0;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const canSubmit = isNameValid && isEmailValid;

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[AuraLab.Design] ${selectedInterest} — ${name.trim()}`);
    const bodyLines = [
      `Interest: ${selectedInterest}`,
      `Name: ${name.trim()}`,
      `Work Email: ${email.trim()}`,
      company.trim() ? `Company / Organisation: ${company.trim()}` : null,
      '',
      details.trim() || 'Looking forward to starting a conversation.',
    ].filter((line): line is string => line !== null);

    return `mailto:vikramtheartist@gmail.com?subject=${subject}&body=${encodeURIComponent(
      bodyLines.join('\n')
    )}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setCompany('');
    setDetails('');
    setSelectedInterest(INTERESTS[0]);
  };

  return (
    <main className="cnt-page">
      {/* Subtle Architectural Backdrop */}
      <div className="cnt-backdrop" aria-hidden="true">
        <div className="cnt-grid-overlay" />
        <div className="cnt-glow-a" />
        <div className="cnt-glow-b" />
      </div>

      <div className="cnt-shell">
        {/* Bold Studio Hero */}
        <section className="cnt-hero" aria-labelledby="cnt-hero-title">
          <div className="cnt-hero-copy">
            <h1 id="cnt-hero-title" className="cnt-h1">
              Let&apos;s make
              <br />
              <span className="cnt-h1-nowrap">
                something <span className="cnt-lime">matter.</span>
              </span>
            </h1>

            <div className="cnt-intro-copy">
              <p className="cnt-intro-lead">A good product starts with a good conversation.</p>
              <p className="cnt-intro-sub">
                Whether you&apos;re exploring an AI product, rethinking an existing experience or
                helping your organisation move from experimentation to meaningful adoption — tell us
                what you&apos;re working on.
              </p>
              <p className="cnt-intro-sub" style={{ marginTop: 12, fontSize: 14, opacity: 0.78 }}>
                International founder-led consultancy serving teams in{' '}
                <Link to="/locations/dubai/" style={{ color: '#d7ff32', textDecoration: 'underline' }}>
                  Dubai &amp; the UAE
                </Link>
                , GCC, UK, Europe, India, and worldwide.
              </p>
            </div>
          </div>
        </section>

        {/* Open Dark Studio Inquiry Form */}
        <section className="cnt-form-wrap" aria-label="Project inquiry form">
          {submitted ? (
            <div className="cnt-success" aria-live="polite">
              <span className="cnt-eyebrow">READY TO SEND</span>
              <h2>Thanks, {name.trim()}.</h2>
              <p>
                No automated backend endpoint is connected in this static build yet. Click below to
                open your pre-filled inquiry in your email client so it reaches us directly, or edit
                your note.
              </p>
              <div className="cnt-success-actions">
                <a href={buildMailtoHref()} className="btn cnt-btn-lime">
                  <span>Send via Email</span>
                  <ArrowRightSvg size={16} />
                </a>
                <button type="button" onClick={handleReset} className="cnt-reset-btn">
                  Edit inquiry
                </button>
              </div>
            </div>
          ) : (
            <form className="cnt-form" onSubmit={handleSubmit} noValidate>
              <span className="cnt-field-label">I&apos;m Interested in...</span>
              <div className="cnt-interests" role="radiogroup" aria-label="Project interest">
                {INTERESTS.map((item) => {
                  const isSelected = selectedInterest === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      className={`cnt-tile ${isSelected ? 'selected' : ''}`}
                      onClick={() => setSelectedInterest(item)}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>

              <div className="cnt-inputs-row">
                <div className="cnt-field">
                  <label htmlFor="cnt-name" className="sr-only">
                    Name
                  </label>
                  <input
                    id="cnt-name"
                    name="name"
                    type="text"
                    className="cnt-line-input"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="cnt-field">
                  <label htmlFor="cnt-email" className="sr-only">
                    Work email
                  </label>
                  <input
                    id="cnt-email"
                    name="email"
                    type="email"
                    className="cnt-line-input"
                    placeholder="Your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="cnt-field cnt-field-full">
                <label htmlFor="cnt-company" className="sr-only">
                  Company or organisation (optional)
                </label>
                <input
                  id="cnt-company"
                  name="company"
                  type="text"
                  className="cnt-line-input"
                  placeholder="Company or organisation (optional)"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>

              <div className="cnt-field cnt-field-full">
                <label htmlFor="cnt-details" className="sr-only">
                  Project details
                </label>
                <textarea
                  id="cnt-details"
                  name="details"
                  className="cnt-line-textarea"
                  placeholder="Tell us about your project"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                />
              </div>

              <div className="cnt-submit-row">
                <RippleButton
                  type="submit"
                  className={`btn cnt-btn-lime cnt-btn-send ${
                    !canSubmit ? 'cnt-submit-disabled' : ''
                  }`}
                  disabled={!canSubmit}
                >
                  <span>Start a conversation</span>
                  <ArrowRightSvg size={18} />
                </RippleButton>

                <div className="cnt-human-note">
                  <strong>Not sure where to begin?</strong>
                  <span>That&apos;s perfectly fine. Tell us what&apos;s on your mind.</span>
                </div>
              </div>
            </form>
          )}
        </section>
      </div>
    </main>
  );
};
