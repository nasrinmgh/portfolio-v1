import Reveal from './Reveal.jsx';
import ProjectCard from './ProjectCard.jsx';

export default function Work({ projects, onOpen }) {
  const years = projects
    .map((p) => {
      const match = String(p.year ?? '').match(/\b(19|20)\d{2}\b/);
      return match ? Number(match[0]) : NaN;
    })
    .filter((y) => Number.isFinite(y));
  const span = years.length ? `${Math.min(...years)}—${Math.max(...years)}` : '';

  return (
    <section className="section work" id="work">
      <div className="container">
        <div className="section-head">
          <div className="section-head-copy">
            <Reveal as="p" className="eyebrow">
              <span className="eyebrow-num">01</span> Selected work
            </Reveal>
            <h2 className="section-title">
              <Reveal as="span" className="line" delay={0.05}>
                Small projects,
              </Reveal>
              <Reveal as="span" className="line grad animated-grad" delay={0.12}>
                real solutions.
              </Reveal>
            </h2>
          </div>

          <Reveal className="work-aside" delay={0.18}>
            <div className="work-stats">
              <div>
                <strong>{String(projects.length).padStart(2, '0')}</strong>
                <span>Projects</span>
              </div>
              {span && (
                <div>
                  <strong>{span}</strong>
                  <span>Timeline</span>
                </div>
              )}
            </div>
            <p className="section-note">
              Open any card for the overview, key features, tech stack and links.
            </p>
          </Reveal>
        </div>

        <div className="bento">
          {projects.map((project, index) => (
            <Reveal
              key={project.id}
              className="bento-item"
              data-size={project.size || 'standard'}
              delay={(index % 3) * 0.08}
              y={36}
            >
              <ProjectCard project={project} index={index} onOpen={onOpen} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
