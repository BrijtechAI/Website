import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

/** Tracing beam (21st.dev scroll-beam pattern): vertical rail with an
 *  orange beam + travelling node that follows scroll progress through
 *  the wrapped section. Desktop rail, subtle on mobile. */
export default function TracingBeam({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const beam = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.5 });
  const nodeTop = useTransform(beam, (v) => `${Math.min(1, Math.max(0, v)) * 100}%`);

  return (
    <div ref={ref} className="relative">
      <div aria-hidden className={`absolute bottom-0 left-[7px] top-0 w-px md:left-[15px] ${dark ? 'bg-paper/15' : 'bg-ink/12'}`}>
        <motion.div style={{ scaleY: reduce ? 1 : beam }}
          className="h-full w-full origin-top bg-signal" />
        {!reduce && (
          <motion.span style={{ top: nodeTop }}
            className="absolute left-1/2 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-signal md:block" />
        )}
      </div>
      <div className="pl-8 md:pl-14">{children}</div>
    </div>
  );
}
