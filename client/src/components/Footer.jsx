import { Icon, BrandIcon } from './Icons.jsx';

export default function Footer({ site }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="brand-mark" aria-hidden="true">
              {site.initials}
            </span>
            <div>
              <strong>{site.name}</strong>
              <span>{site.role}</span>
            </div>
          </div>
          <a href="#top" className="footer-back">
            Back to top <Icon name="arrowUpRight" size={16} />
          </a>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="footer-stack">Designed &amp; built with React, Vite, Express + Motion</p>
          {site.socials?.length > 0 && (
            <div className="footer-socials">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  className="footer-social"
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (opens in a new tab)`}
                >
                  <BrandIcon name={social.icon} size={17} />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
