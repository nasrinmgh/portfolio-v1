import { Icon } from './Icons.jsx';
import Reveal from './Reveal.jsx';

/* Skill groups share one accent — the palette stays quiet and editorial. */
const GROUP_META = {
  Frontend: { icon: 'code', color: 'var(--accent)' },
  Backend: { icon: 'server', color: 'var(--accent)' },
  'Databases & tools': { icon: 'database', color: 'var(--accent)' },
};

export default function About({ site }) {
  const { about, role, availability } = site;

  return (
    <section className="section about" id="about">
      <span className="about-glow" aria-hidden="true" />
      <div className="container about-grid">
        <div className="about-copy">
          <Reveal as="p" className="eyebrow">
            <span className="eyebrow-num">02</span> About me
          </Reveal>

          <Reveal as="h2" className="section-title" delay={0.05} blur>
            {role}
          </Reveal>

          <Reveal as="p" className="about-lead" delay={0.12}>
            {about.lead}
          </Reveal>

          <Reveal as="p" className="about-body" delay={0.18}>
            {about.body}
          </Reveal>

          <Reveal className="about-code" delay={0.24}>
            <code>
              <span className="c-kw">while</span> <span className="c-punc">(</span>
              <span className="c-var">curious</span>
              <span className="c-punc">) {'{'}</span> <span className="c-fn">build</span>
              <span className="c-punc">();</span> <span className="c-fn">learn</span>
              <span className="c-punc">(); {'}'}</span>
              <span className="caret" aria-hidden="true" />
            </code>
          </Reveal>

          <Reveal className="about-status" delay={0.3}>
            <span className="pulse-dot" aria-hidden="true" />
            {availability}
          </Reveal>
        </div>

        <div className="about-groups">
          {about.groups.map((group, index) => {
            const meta = GROUP_META[group.label] || { icon: 'sparkle', color: 'var(--accent)' };
            return (
              <Reveal
                key={group.label}
                className="group-card"
                delay={index * 0.09}
                style={{ '--g': meta.color }}
              >
                <div className="group-head">
                  <span className="group-ico" aria-hidden="true">
                    <Icon name={meta.icon} size={18} />
                  </span>
                  <h3>{group.label}</h3>
                  <span className="group-num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <ul className="chips">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
