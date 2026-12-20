import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';

/** Word-by-word scroll reveal (21st.dev "text scroll" pattern, editorial cut).
 *  Wrap accent words in *asterisks* for Instrument Serif italic in signal orange. */
function Word({ progress, range, accent, children }: {
  progress: MotionValue<number>; range: [number, number]; accent: boolean; children: string;
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [14, 0]);
  return (
    <motion.span style={{ opacity, y }} className={`inline-block ${accent ? 'font-serif font-normal normal-case italic tracking-normal text-signal' : ''}`}>
      {children}&nbsp;
    </motion.span>
  );
}

export default function ScrollTextReveal({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className} aria-label={text.replace(/\*/g, '')}>
      {words.map((raw, i) => {
        const accent = raw.startsWith('*');
        const word = raw.replace(/\*/g, '');
        if (reduce) {
          return (
            <span key={i} aria-hidden className={accent ? 'font-serif font-normal normal-case italic tracking-normal text-signal' : ''}>
              {word}&nbsp;
            </span>
          );
        }
        const start = i / words.length;
        return (
          <Word key={i} progress={scrollYProgress} range={[start, Math.min(1, start + 1.6 / words.length)]} accent={accent}>
            {word}
          </Word>
        );
      })}
    </p>
  );
}
