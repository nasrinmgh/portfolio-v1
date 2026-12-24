import { motion, useReducedMotion } from 'motion/react';

export const EASE = [0.22, 1, 0.36, 1];

/**
 * Scroll-triggered reveal built on Framer Motion.
 * When the visitor prefers reduced motion the children render as plain,
 * fully visible markup — no transforms, no opacity tricks.
 */
export default function Reveal({
  as = 'div',
  children,
  delay = 0,
  y = 30,
  blur = false,
  amount = 0.18,
  className,
  style,
  ...rest
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    const Plain = as;
    return (
      <Plain className={className} style={style} {...rest}>
        {children}
      </Plain>
    );
  }

  const Comp = motion[as] || motion.div;

  return (
    <Comp
      className={className}
      style={style}
      initial={{ opacity: 0, y, ...(blur ? { filter: 'blur(10px)' } : null) }}
      whileInView={{ opacity: 1, y: 0, ...(blur ? { filter: 'blur(0px)' } : null) }}
      viewport={{ once: true, amount, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Comp>
  );
}
