import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/* Pinned colour-hill reveal: paper -> orange hill -> ink, into the agent layer.
   Original adaptation of a scroll-gradient-reveal mechanic (CSS, no WebGL). */
export default function GradientReveal() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const hillY = useTransform(scrollYProgress, [0, 0.55], ['78%', '0%']);
  const hillRadius = useTransform(scrollYProgress, [0, 0.55], ['50% 50% 0 0 / 18% 18% 0 0', '0% 0% 0 0 / 0% 0% 0 0']);
  const inkY = useTransform(scrollYProgress, [0.45, 1], ['100%', '0%']);
  const inkRadius = useTransform(scrollYProgress, [0.45, 1], ['50% 50% 0 0 / 14% 14% 0 0', '0% 0% 0 0 / 0% 0% 0 0']);
  const firstOpacity = useTransform(scrollYProgress, [0, 0.16, 0.34], [1, 1, 0]);
  const secondOpacity = useTransform(scrollYProgress, [0.3, 0.52, 0.8], [0, 1, 0]);
  const thirdOpacity = useTransform(scrollYProgress, [0.75, 0.95], [0, 1]);
  const grainOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.25, 0.6, 0.35]);

  if (reduce) return null;

  return (
    <div ref={ref} className="relative" style={{ height: '190vh' }} aria-hidden>
      <div className="sticky top-0 h-screen overflow-hidden bg-paper">
        <motion.div style={{ opacity: firstOpacity }} className="absolute inset-0 z-10 flex flex-col items-center justify-center px-5 text-center">
          <p className="font-kicker text-[11px] uppercase tracking-[0.24em] text-ink/55">Scroll to reveal</p>
          <p className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink md:text-7xl">
            The agent<br /><span className="font-serif font-normal normal-case italic tracking-normal text-signal">layer</span>
          </p>
        </motion.div>
        <motion.div style={{ y: hillY, borderRadius: hillRadius }} className="absolute inset-0 bg-signal" />
        <motion.div style={{ opacity: secondOpacity }} className="absolute inset-0 z-10 flex items-center justify-center px-5 text-center">
          <p className="font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink md:text-7xl">
            Something new<br /><span className="font-serif font-normal normal-case italic tracking-normal">is working.</span>
          </p>
        </motion.div>
        <motion.div style={{ y: inkY, borderRadius: inkRadius }} className="absolute inset-0 bg-ink" />
        <motion.div style={{ opacity: thirdOpacity }} className="absolute inset-0 z-10 flex items-center justify-center px-5 text-center">
          <p className="font-kicker text-[12px] uppercase tracking-[0.3em] text-paper/70">↓ &nbsp;Enter the network&nbsp; ↓</p>
        </motion.div>
        <motion.div style={{ opacity: grainOpacity }} className="grain pointer-events-none absolute inset-0 z-20" />
      </div>
    </div>
  );
}
