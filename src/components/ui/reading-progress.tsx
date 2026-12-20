import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

/** Reading progress bar pinned under the header (blog articles, legal). */
export default function ReadingProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });
  if (reduce) return null;
  return (
    <motion.div aria-hidden style={{ scaleX }}
      className="fixed inset-x-0 top-16 z-40 h-[3px] origin-left bg-signal" />
  );
}
