import { useState } from 'react';
import { Icon, BrandIcon } from './Icons.jsx';
import Reveal from './Reveal.jsx';

/* Show social links without the protocol/trailing slash, e.g. linkedin.com/in/name */
const prettyUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export default function Contact({ site }) {
  const { contact, socials = [], availability } = site;
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <section className="section contact" id="contact">
      <div className="container contact-grid">
        <div className="contact-copy">
          <Reveal as="p" className="eyebrow">
            <span className="eyebrow-num">03</span> Contact
          </Reveal>
          <Reveal as="h2" className="section-title" delay={0.05} blur>
            {contact.heading}
          </Reveal>
          <Reveal as="p" className="contact-text" delay={0.12}>
            {contact.text}
          </Reveal>

          <Reveal className="contact-meta" delay={0.18}>
            <span>
              <span className="pulse-dot" aria-hidden="true" /> {availability}
            </span>
            {contact.location && (
              <span>
                <Icon name="mapPin" size={15} /> {contact.location}
              </span>
            )}
          </Reveal>
        </div>

        <Reveal className="contact-card" delay={0.16} y={36}>
          <p className="contact-card-title">Reach me directly</p>

          <div className="contact-channels">
            <div className="contact-channel">
              <a className="contact-channel-main" href={`mailto:${contact.email}`}>
                <span className="contact-ico" aria-hidden="true">
                  <Icon name="mail" size={18} />
                </span>
                <span className="contact-channel-text">
                  <small>Email</small>
                  <strong>{contact.email}</strong>
                </span>
                <Icon name="arrowUpRight" size={16} className="contact-channel-arrow" />
              </a>
              <button
                type="button"
                className="copy-btn"
                onClick={copyEmail}
                aria-label={copied ? 'Email address copied' : 'Copy email address'}
              >
                <Icon name={copied ? 'check' : 'copy'} size={16} />
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            {socials.map((social) => (
              <div className="contact-channel" key={social.label}>
                <a
                  className="contact-channel-main"
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (opens in a new tab)`}
                >
                  <span className="contact-ico" aria-hidden="true">
                    <BrandIcon name={social.icon} size={17} />
                  </span>
                  <span className="contact-channel-text">
                    <small>{social.label}</small>
                    <strong>{prettyUrl(social.url)}</strong>
                  </span>
                  <Icon name="arrowUpRight" size={16} className="contact-channel-arrow" />
                </a>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
