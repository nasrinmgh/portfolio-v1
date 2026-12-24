import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { Icon } from './Icons.jsx';
import ProjectCover from './Covers.jsx';

export default function ProjectCard({ project, index = 0, onOpen }) {
  const reduce = useReducedMotion();
  const { title, kind, year, overview, stack = [], cover } = project;

  /* Pointer-driven tilt: a few degrees at most, spring-damped back to flat. */
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 240, damping: 24, mass: 0.5 });
  const rotateY = useSpring(tiltY, { stiffness: 240, damping: 24, mass: 0.5 });

  const handleMove = (event) => {
    if (reduce || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(-py * 4);
    tiltY.set(px * 5);
    event.currentTarget.style.setProperty('--mx', `${((px + 0.5) * 100).toFixed(1)}%`);
    event.currentTarget.style.setProperty('--my', `${((py + 0.5) * 100).toFixed(1)}%`);
  };

  const handleLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <motion.article
      className="project"
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      whileHover={reduce ? undefined : { y: -5 }}
      transition={{ type: 'spring', stiffness: 320, damping: 26, mass: 0.6 }}
    >
      <div className="project-cover">
        <ProjectCover name={cover} image={project.image} />
        <span className="project-index" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="project-view" aria-hidden="true">
          Open project <Icon name="arrowUpRight" size={14} />
        </span>
      </div>

      <div className="project-body">
        <div className="project-meta">
          {kind && <span className="project-kind">{kind}</span>}
          {year && <span className="project-year">{year}</span>}
        </div>

        <h3 className="project-title">{title}</h3>
        <p className="project-overview">{overview}</p>

        <div className="project-foot">
          <ul className="chips" aria-label="Tech stack">
            {stack.slice(0, 3).map((item) => (
              <li key={item}>{item}</li>
            ))}
            {stack.length > 3 && <li className="chip-more">+{stack.length - 3}</li>}
          </ul>
          <span className="project-more" aria-hidden="true">
            Details <Icon name="arrowUpRight" size={15} />
          </span>
        </div>
      </div>

      <button
        type="button"
        className="project-open"
        onClick={() => onOpen(project)}
        aria-label={`View details for ${title}`}
      />
    </motion.article>
  );
}
