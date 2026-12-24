import { useRef } from 'react';
import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from 'motion/react';

function Star(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <path
        d="M12 0c.8 6.4 5.6 11.2 12 12-.8.8-11.2 5.6-12 12-.8-6.4-5.6-11.2-12-12C6.4 11.2 11.2 6.4 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Seamless, pause-on-hover ticker. Speed is normalised in pixels per second
 * (independent of frame rate) and the strip renders twice so the loop wraps
 * without a visible jump.
 */
export default function Marquee({ items, speed = 42, reverse = false, label = 'Tools and technologies' }) {
  const reduce = useReducedMotion();
  const trackRef = useRef(null);
  const x = useMotionValue(0);
  const offset = useRef(reverse ? 0 : 0);
  const paused = useRef(false);

  useAnimationFrame((_time, delta) => {
    if (reduce || paused.current || !trackRef.current) return;
    const half = trackRef.current.scrollWidth / 2;
    if (!half) return;

    offset.current += ((reverse ? 1 : -1) * speed * Math.min(delta, 64)) / 1000;

    if (offset.current <= -half) offset.current += half;
    if (offset.current >= 0 && reverse) offset.current -= half;

    x.set(offset.current);
  });

  const group = (copyIndex) => (
    <ul className="marquee-group" key={copyIndex} aria-hidden={copyIndex === 1 ? 'true' : undefined}>
      {items.map((item, i) => (
        <li key={`${item}-${i}`}>
          <span>{item}</span>
          <Star className="marquee-star" />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className="marquee"
      role="group"
      aria-label={label}
      onMouseEnter={() => {
        paused.current = true;
      }}
      onMouseLeave={() => {
        paused.current = false;
      }}
    >
      <motion.div ref={trackRef} className="marquee-track" style={{ x }}>
        {group(0)}
        {group(1)}
      </motion.div>
    </div>
  );
}
