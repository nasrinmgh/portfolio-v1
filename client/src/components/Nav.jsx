import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react';
import { Icon } from './Icons.jsx';
import Magnetic from './Magnetic.jsx';
import { EASE } from './Reveal.jsx';

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav({ site, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (value) => setScrolled(value > 24));

  /* Scroll-spy: highlight the section currently in the middle of the viewport */
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  /* Mobile menu: close on Escape or when the viewport grows back to desktop */
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const close = () => setOpen(false);
  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  return (
    <motion.header
      className={`nav ${scrolled || open ? 'is-scrolled' : ''}`}
      initial={reduce ? false : { y: -76, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.75, ease: EASE, delay: 0.05 }}
    >
      <div className="container nav-inner">
        <a href="#top" className="brand" onClick={close} aria-label={`${site.name} — back to top`}>
          <motion.span
            className="brand-mark"
            aria-hidden="true"
            whileHover={reduce ? undefined : { rotate: -8, scale: 1.06 }}
            transition={{ type: 'spring', stiffness: 420, damping: 14 }}
          >
            {site.initials}
          </motion.span>
          <span className="brand-name">
            {site.name}
            <span className="brand-dot">.</span>
          </span>
        </a>

        <nav id="primary-nav" className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Primary">
          {LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={isActive ? 'is-active' : ''}
                aria-current={isActive ? 'true' : undefined}
                onClick={close}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="nav-link-label">{link.label}</span>
              </a>
            );
          })}
          <a href="#contact" className="btn btn-primary nav-menu-cta" onClick={close}>
            Let&apos;s talk <Icon name="arrowUpRight" size={16} />
          </a>
        </nav>

        <div className="nav-actions">
          <motion.button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${nextTheme} mode`}
            title={`Switch to ${nextTheme} mode`}
            whileHover={reduce ? undefined : { scale: 1.06 }}
            whileTap={reduce ? undefined : { scale: 0.9 }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                className="icon-swap"
                initial={reduce ? false : { rotate: -80, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { rotate: 80, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
              >
                <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
              </motion.span>
            </AnimatePresence>
          </motion.button>

          <Magnetic strength={0.2} className="nav-cta-wrap">
            <a href="#contact" className="btn btn-primary btn-sm nav-cta">
              Let&apos;s talk <Icon name="arrowUpRight" size={15} />
            </a>
          </Magnetic>

          <button
            type="button"
            className="icon-btn nav-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'close' : 'open'}
                className="icon-swap"
                initial={{ rotate: -60, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 60, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <Icon name={open ? 'x' : 'menu'} size={20} />
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>
    </motion.header>
  );
}
