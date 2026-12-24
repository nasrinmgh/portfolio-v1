import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Icon, BrandIcon } from './Icons.jsx';
import ProjectCover from './Covers.jsx';

export default function ProjectModal({ project, onClose }) {
  const reduce = useReducedMotion();
  const panelRef = useRef(null);
  const lastFocused = useRef(null);

  /* Lock scroll, move focus into the dialog, trap Tab, close on Escape */
  useEffect(() => {
    if (!project) return undefined;

    lastFocused.current = document.activeElement;
    document.documentElement.classList.add('modal-open');

    const focusTimer = window.setTimeout(() => {
      panelRef.current?.querySelector('.modal-close')?.focus();
    }, 40);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;

      const panel = panelRef.current;
      if (!panel) return;
      const focusable = panel.querySelectorAll(
        'button:not([disabled]), a[href], input, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      document.documentElement.classList.remove('modal-open');
      if (lastFocused.current instanceof HTMLElement) lastFocused.current.focus();
    };
  }, [project, onClose]);

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal"
          className="modal-root"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={panelRef}
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={reduce ? false : { opacity: 0, y: 34, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28, mass: 0.8 }}
          >
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close project details"
            >
              <Icon name="x" size={20} />
            </button>

            <div className="modal-card">
              <div
                className="modal-cover"
                style={project.imageFocus ? { '--cover-pos': project.imageFocus } : undefined}
              >
                <ProjectCover name={project.cover} image={project.image} />
              </div>

              <div className="modal-body">
                <div className="project-meta">
                  {project.kind && <span className="project-kind">{project.kind}</span>}
                  {project.year && <span className="project-year">{project.year}</span>}
                </div>

                <h2 id="project-modal-title" className="modal-title">
                  {project.title}
                </h2>
                <p className="modal-overview">{project.overview}</p>

                {project.features?.length > 0 && (
                  <section className="modal-section" aria-label="Key features">
                    <h3>
                      <span className="modal-section-dot" aria-hidden="true" />
                      Key features
                    </h3>
                    <ul className="feature-list">
                      {project.features.map((feature, i) => (
                        <motion.li
                          key={feature}
                          initial={reduce ? false : { opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.12 + i * 0.05, duration: 0.4, ease: 'easeOut' }}
                        >
                          <span className="feature-ico" aria-hidden="true">
                            <Icon name="check" size={13} strokeWidth={2.6} />
                          </span>
                          <span>{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </section>
                )}

                {project.stack?.length > 0 && (
                  <section className="modal-section" aria-label="Tech stack">
                    <h3>
                      <span className="modal-section-dot" aria-hidden="true" />
                      Tech stack
                    </h3>
                    <ul className="chips chips-lg">
                      {project.stack.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                )}

                <div className="modal-links">
                  {project.live && (
                    <a
                      className="btn btn-primary"
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live demo <Icon name="external" size={16} />
                    </a>
                  )}
                  {project.code && (
                    <a
                      className="btn btn-ghost"
                      href={project.code}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <BrandIcon name="github" size={17} /> GitHub
                    </a>
                  )}
                  {!project.live && !project.code && (
                    <p className="modal-note">
                      <Icon name="sparkle" size={15} /> Live demo and GitHub links for this project
                      can be shared on request.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
