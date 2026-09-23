import { motion, useReducedMotion } from 'framer-motion';

/**
 * Subtle scroll-reveal wrapper.
 * - Fades + lifts content into view once, when it enters the viewport.
 * - Fully respects prefers-reduced-motion: when set, content renders
 *   statically with no transform/opacity animation.
 *
 * Props:
 *   as        - element/motion tag to render (default 'div')
 *   delay     - stagger delay in seconds
 *   y         - initial vertical offset in px (default 24)
 *   className - passthrough classes
 */
export default function Reveal({
  children,
  as = 'div',
  delay = 0,
  y = 24,
  className = '',
  ...rest
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] || motion.div;

  if (reduce) {
    const Tag = as;
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
