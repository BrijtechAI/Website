import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Mic, RotateCcw, Sparkles } from 'lucide-react';

/* "Talk to the agent" demo: dictation grains mound up as words stream in.
   Uses Web Speech API when available, else a simulated phrase. Demo only, 
   no audio is stored or sent anywhere. Original adaptation. */
const SAMPLE = 'Follow up with yesterday’s leads and book calls for the hot ones';
const REPLY = 'On it, 14 leads checked, 3 hot. Drafts ready for your approval, calls proposed in their timezone.';

type SR = { start: () => void; stop: () => void; onresult: ((e: any) => void) | null; onend: (() => void) | null; onerror: (() => void) | null; interimResults: boolean; lang: string };

export default function VoiceDemo() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<'idle' | 'listening' | 'done'>('idle');
  const [words, setWords] = useState<string[]>([]);
  const [live, setLive] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const level = useRef(0);
  const timers = useRef<number[]>([]);

  const hasSR = typeof window !== 'undefined' && !!((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);

  /* grain mound canvas */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => { canvas.width = canvas.offsetWidth * dpr; canvas.height = canvas.offsetHeight * dpr; };
    resize();
    window.addEventListener('resize', resize);
    let raf = 0; let t = 0;
    const grains = Array.from({ length: 260 }, (_, i) => ({ seed: i * 137.5, r: 1 + (i % 3) }));
    const draw = () => {
      t += 0.016;
      level.current += ((phase === 'listening' ? 1 : phase === 'done' ? 0.35 : 0.12) - level.current) * 0.05;
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      grains.forEach((g, i) => {
        const frac = i / grains.length;
        const x = W / 2 + Math.sin(g.seed) * W * 0.42 * (0.35 + frac * 0.65);
        const mound = Math.exp(-Math.pow((x - W / 2) / (W * 0.24), 2));
        const bounce = reduce ? 0 : Math.abs(Math.sin(t * 3 + g.seed)) * H * 0.16 * level.current * mound;
        const y = H - 8 * dpr - frac * H * 0.52 * level.current * mound - bounce;
        ctx.beginPath();
        ctx.arc(x, y, g.r * dpr, 0, Math.PI * 2);
        ctx.fillStyle = i % 7 === 0 ? '#ff6a13' : 'rgba(247,247,245,0.85)';
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, [phase, reduce]);

  const finish = (text: string) => {
    setWords(text.split(/\s+/).filter(Boolean));
    setPhase('done');
  };

  const simulate = () => {
    setLive(false); setWords([]); setPhase('listening');
    const ws = SAMPLE.split(' ');
    ws.forEach((w, i) => {
      timers.current.push(window.setTimeout(() => setWords(ws.slice(0, i + 1)), reduce ? 0 : 260 * (i + 1)));
    });
    timers.current.push(window.setTimeout(() => setPhase('done'), reduce ? 50 : 260 * ws.length + 500));
  };

  const startMic = () => {
    if (!hasSR) { simulate(); return; }
    try {
      const Ctor = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const rec: SR = new Ctor();
      rec.interimResults = true; rec.lang = 'en-US';
      setLive(true); setWords([]); setPhase('listening');
      rec.onresult = (e: any) => {
        const text = Array.from(e.results).map((r: any) => r[0].transcript).join(' ');
        setWords(text.split(/\s+/).filter(Boolean));
        if (e.results[e.results.length - 1].isFinal) finish(text);
      };
      rec.onerror = () => simulate();
      rec.onend = () => setPhase((p) => (p === 'listening' ? 'done' : p));
      rec.start();
    } catch { simulate(); }
  };

  const reset = () => { timers.current.forEach(clearTimeout); timers.current = []; setWords([]); setPhase('idle'); setLive(false); };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  return (
    <div className="border border-ink bg-ink text-paper shadow-[12px_12px_0_#ff6a13]">
      <div className="flex items-center justify-between border-b border-paper/15 px-6 py-3.5 font-kicker text-[11px] uppercase tracking-[0.16em] text-paper/60">
        <span>Talk to the agent, demo</span>
        <span className="text-signal">{phase === 'listening' ? (live ? '● listening' : '● dictating') : phase === 'done' ? '✓ understood' : 'ready'}</span>
      </div>
      <canvas ref={canvasRef} className="h-40 w-full md:h-48" aria-hidden />
      <div className="flex h-10 items-end justify-center gap-[3px] px-6" aria-hidden>
        {Array.from({ length: 48 }).map((_, i) => (
          <motion.span key={i} className="w-[3px] bg-signal"
            animate={reduce || phase !== 'listening' ? { height: 4 } : { height: [4, 6 + ((i * 37) % 26), 4] }}
            transition={{ duration: 0.7, repeat: phase === 'listening' && !reduce ? Infinity : 0, delay: (i % 12) * 0.05 }} />
        ))}
      </div>
      <div className="px-6 pb-6 md:px-8">
        <p className="min-h-[3.5rem] font-serif text-2xl italic leading-snug md:text-3xl" aria-live="polite">
          {words.length ? `“${words.join(' ')}”` : <span className="text-paper/40">Say the busywork out loud…</span>}
        </p>
        {phase !== 'idle' && (
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Detected intents">
            {['Intent: book meeting', 'Tool: calendar', 'Tool: CRM', 'Approval: required'].map((chip) => (
              <span key={chip} className="border border-signal/60 px-3 py-1.5 font-kicker text-[10px] uppercase tracking-[0.12em] text-signal">{chip}</span>
            ))}
          </div>
        )}
        <AnimatePresence>
          {phase === 'done' && (
            <motion.p initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="mt-4 flex gap-3 border-l-2 border-signal pl-4 text-paper/85">
              <Sparkles className="mt-1 h-4 w-4 shrink-0 text-signal" />{REPLY}
            </motion.p>
          )}
        </AnimatePresence>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="button" onClick={phase === 'idle' ? startMic : reset}
            className="inline-flex items-center gap-2 bg-signal px-6 py-3.5 font-kicker text-[12px] font-medium uppercase tracking-[0.12em] text-ink transition-transform hover:-translate-y-0.5">
            {phase === 'idle' ? <><Mic className="h-4 w-4" /> {hasSR ? 'Tap & speak' : 'Play dictation'}</> : <><RotateCcw className="h-4 w-4" /> Run it again</>}
          </button>
          {hasSR && phase === 'idle' && (
            <button type="button" onClick={simulate} className="border border-paper/40 px-5 py-3.5 font-kicker text-[12px] uppercase tracking-[0.12em] text-paper/80 hover:border-signal hover:text-signal">Use sample phrase</button>
          )}
          <span className="font-kicker text-[10px] uppercase tracking-[0.14em] text-paper/45">Demo, no audio stored or sent</span>
        </div>
      </div>
    </div>
  );
}
