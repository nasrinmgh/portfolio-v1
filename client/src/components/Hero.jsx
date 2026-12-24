import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Icon } from './Icons.jsx';
import Magnetic from './Magnetic.jsx';
import Marquee from './Marquee.jsx';
import RobotPoster from './robot/RobotPoster.jsx';

const EASE_OUT = [0.22, 1, 0.36, 1];

const copyStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.085, delayChildren: 0.14 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: EASE_OUT },
  },
};

const wordReveal = {
  hidden: { y: '114%' },
  show: { y: '0%', transition: { duration: 0.95, ease: EASE_OUT } },
};

/* Only two words of the tagline take the accent — keeps the palette quiet. */
const TAG_ACCENTS = new Set(['logic', 'solutions']);

export default function Hero({ site, projectCount = 0, years = '', robotPosterVisible = true }) {
  const reduce = useReducedMotion();
  const heroRef = useRef(null);

  /* Scroll-linked parallax: background drifts slowly, stage props lift slightly */
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const artY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -52]);

  const titleWords = site.heroTitle.split(' ');
  const taglineWords = site.tagline.split(' ');
  const animated = !reduce;

  return (
    <section className="hero" id="top" ref={heroRef}>
      {/* Quiet wash + fine grid */}
      <motion.div className="hero-bg" style={{ y: bgY }} aria-hidden="true">
        <span className="mesh mesh-1" />
        <span className="mesh mesh-2" />
        <span className="hero-rings" />
        <span className="hero-grid" />
      </motion.div>

      <div className="container hero-inner">
        <motion.div
          className="hero-copy"
          variants={copyStagger}
          initial={animated ? 'hidden' : false}
          animate={animated ? 'show' : undefined}
        >
          <motion.div className="hero-topline" variants={fadeUp}>
            <span className="hero-badge">
              <span className="pulse-dot" aria-hidden="true" />
              {site.availability}
            </span>
            <span className="hero-coord" aria-hidden="true">
              Portfolio · 2026
            </span>
          </motion.div>

          <motion.h1 className="hero-title" variants={copyStagger}>
            <span className="sr-only">
              {site.heroTitle} {site.heroAccent}
            </span>
            <span className="title-line" aria-hidden="true">
              {titleWords.map((word, i) => (
                <span className="word-mask" key={`${word}-${i}`}>
                  <motion.span className="word" variants={wordReveal}>
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
            <span className="title-line title-line-accent" aria-hidden="true">
              <span className="word-mask">
                <motion.span className="word title-accent" variants={wordReveal}>
                  {site.heroAccent}
                </motion.span>
              </span>
            </span>
          </motion.h1>

          <motion.p className="hero-tagline" variants={fadeUp}>
            {taglineWords.map((word, i) => {
              const clean = word.toLowerCase().replace(/[^a-z]/g, '');
              return (
                <span key={`${word}-${i}`}>
                  {TAG_ACCENTS.has(clean) ? <span className="tw">{word}</span> : word}
                  {i < taglineWords.length - 1 ? ' ' : ''}
                </span>
              );
            })}
          </motion.p>

          <motion.p className="hero-intro" variants={fadeUp}>
            {site.heroIntro}
          </motion.p>

          <motion.div className="hero-cta" variants={fadeUp}>
            <Magnetic>
              <a href="#work" className="btn btn-primary btn-lg">
                View my work <Icon name="arrowDown" size={18} />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="btn btn-ghost btn-lg">
                Get in touch <Icon name="arrowRight" size={18} />
              </a>
            </Magnetic>
          </motion.div>

          <motion.div className="hero-meta" variants={fadeUp}>
            <span className="hero-role">
              <Icon name="code" size={15} /> {site.role}
            </span>
            {projectCount > 0 && (
              <>
                <span className="hero-sep" aria-hidden="true" />
                <span>
                  {String(projectCount).padStart(2, '0')} projects{years ? ` · ${years}` : ''}
                </span>
              </>
            )}
          </motion.div>
        </motion.div>

        {/* Stage: backdrop + poster sit under the WebGL companion; the code card
            floats in front so the robot always reads as partly behind the page. */}
        <div className="hero-visual">
          <div className="hero-stage" aria-hidden="true">
            <span className="stage-wash" />
            <span className="stage-ring stage-ring-outer" />
            <span className="stage-ring stage-ring-inner" />
            <div className="robot-anchor" data-robot-anchor="hero">
              <RobotPoster hidden={!robotPosterVisible} />
            </div>
            <span className="hero-bot-tag">
              <i /> EM-01 · scroll companion
            </span>
          </div>

          <motion.div
            className="hero-art-wrap"
            style={{ y: artY }}
            initial={animated ? { opacity: 0, scale: 0.94 } : false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.34, ease: EASE_OUT }}
          >
            <div className="hero-art" aria-hidden="true">
              <div className="art-code">
                <div className="art-bar">
                  <span className="art-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="art-file">
                    <span className="art-file-ico">{'{ }'}</span> elena.js
                  </span>
                  <span className="art-live">
                    <i /> live
                  </span>
                </div>
                <pre className="art-pre">
                  <span className="ln">
                    <span className="kw">const</span> <span className="var">elena</span>{' '}
                    <span className="punc">= {'{'}</span>
                  </span>
                  {'\n'}
                  <span className="ln">
                    {'  '}
                    <span className="prop">role</span>
                    <span className="punc">:</span> <span className="str">&quot;web developer&quot;</span>
                    <span className="punc">,</span>
                  </span>
                  {'\n'}
                  <span className="ln">
                    {'  '}
                    <span className="prop">focus</span>
                    <span className="punc">:</span> [<span className="str">&quot;frontend&quot;</span>
                    <span className="punc">,</span> <span className="str">&quot;backend&quot;</span>]
                    <span className="punc">,</span>
                  </span>
                  {'\n'}
                  <span className="ln">
                    {'  '}
                    <span className="prop">mindset</span>
                    <span className="punc">:</span> <span className="str">&quot;how it works&quot;</span>
                    <span className="punc">,</span>
                  </span>
                  {'\n'}
                  <span className="ln">
                    {'  '}
                    <span className="prop">building</span>
                    <span className="punc">:</span> <span className="str">&quot;ideas → solutions&quot;</span>
                    <span className="punc">,</span>
                  </span>
                  {'\n'}
                  <span className="ln">
                    {'  '}
                    <span className="prop">stack</span>
                    <span className="punc">:</span> [<span className="str">&quot;react&quot;</span>
                    <span className="punc">,</span> <span className="str">&quot;node&quot;</span>
                    <span className="punc">,</span> <span className="str">&quot;express&quot;</span>]
                    <span className="punc">,</span>
                  </span>
                  {'\n'}
                  <span className="ln">
                    <span className="punc">{'};'}</span>
                    <span className="caret" />
                  </span>
                </pre>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="hero-marquee">
        <Marquee items={site.toolkit} />
      </div>
    </section>
  );
}
