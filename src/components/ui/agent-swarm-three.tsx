import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MousePointer2, Orbit } from 'lucide-react';
import * as THREE from 'three';

/*
 * AgentSwarmThree
 * A Three.js scene of a small agent team orbiting a shared core.
 * Five named agents pass orange message packets back to the core.
 * Hover or tap a role in the side panel to highlight that agent.
 * This is a sample demo scene, not a live system.
 *
 * Lazy friendly: import it with React.lazy so three.js stays out of
 * the first bundle, for example:
 *   const AgentSwarmThree = lazy(() => import('./agent-swarm-three'));
 */

type AgentDef = {
  id: string;
  name: string;
  role: string;
  detail: string;
  radius: number;
  speed: number;
  phase: number;
  size: number;
};

const AGENTS: AgentDef[] = [
  {
    id: 'planner',
    name: 'Planner',
    role: 'Breaks the goal into steps',
    detail:
      'Takes the goal, splits it into ordered steps, assigns each step to a specialist and keeps track of what is done, blocked or waiting on a human.',
    radius: 1.55,
    speed: 0.32,
    phase: 0.4,
    size: 0.17,
  },
  {
    id: 'researcher',
    name: 'Researcher',
    role: 'Gathers facts and sources',
    detail:
      'Searches your documents, tools and the web, then returns short findings with sources attached so the rest of the team can trust the input.',
    radius: 2.25,
    speed: -0.22,
    phase: 2.1,
    size: 0.15,
  },
  {
    id: 'writer',
    name: 'Writer',
    role: 'Drafts in your voice',
    detail:
      'Turns the plan and the research into emails, replies, reports or pages, written in your tone and ready for a quick human check.',
    radius: 2.9,
    speed: 0.16,
    phase: 4.0,
    size: 0.15,
  },
  {
    id: 'reviewer',
    name: 'Reviewer',
    role: 'Checks before anything sends',
    detail:
      'Reads every draft against your rules, flags risky claims or missing details, and routes anything sensitive to a person for approval.',
    radius: 2.25,
    speed: 0.26,
    phase: 5.3,
    size: 0.14,
  },
  {
    id: 'tools',
    name: 'Tools',
    role: 'Acts in your systems',
    detail:
      'Calls the APIs and apps you already use, such as CRM, email, calendar and billing, and logs every action so nothing happens off the record.',
    radius: 3.45,
    speed: -0.12,
    phase: 1.2,
    size: 0.16,
  },
];

const SIGNAL = 0xff6a13;
const PAPER = 0xf7f7f5;

/** Position on a tilted orbit ring at a given angle. */
function orbitPoint(radius: number, angle: number, out: THREE.Vector3): THREE.Vector3 {
  out.set(
    Math.cos(angle) * radius,
    Math.sin(angle) * radius * 0.44,
    Math.sin(angle) * radius * 0.58,
  );
  return out;
}

export default function AgentSwarmThree({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(AGENTS[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const highlightRef = useRef<string>(AGENTS[0].id);
  const renderOnceRef = useRef<(() => void) | null>(null);

  const highlightId = hoveredId ?? selectedId;
  const active = AGENTS.find((a) => a.id === highlightId) ?? AGENTS[0];

  useEffect(() => {
    highlightRef.current = highlightId;
    // In reduced motion mode there is no animation loop, so redraw once.
    if (reduce) renderOnceRef.current?.();
  }, [highlightId, reduce]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      if (!renderer.getContext()) throw new Error('no webgl context');
    } catch {
      setWebglFailed(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
    camera.position.set(0, 1.3, 7.4);
    camera.lookAt(0, 0, 0);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.domElement.className = 'absolute inset-0 block h-full w-full';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    // Shared core: orange centre inside a paper wireframe shell.
    const coreInner = new THREE.Mesh(
      track(new THREE.SphereGeometry(0.34, 32, 32)),
      track(new THREE.MeshBasicMaterial({ color: SIGNAL })),
    );
    const coreShell = new THREE.Mesh(
      track(new THREE.IcosahedronGeometry(0.62, 1)),
      track(
        new THREE.MeshBasicMaterial({
          color: PAPER,
          wireframe: true,
          transparent: true,
          opacity: 0.55,
        }),
      ),
    );
    group.add(coreInner, coreShell);

    // Soft halo ring around the core.
    const haloPoints: THREE.Vector3[] = [];
    for (let i = 0; i <= 96; i += 1) {
      const a = (i / 96) * Math.PI * 2;
      haloPoints.push(new THREE.Vector3(Math.cos(a) * 0.95, Math.sin(a) * 0.95, 0));
    }
    const halo = new THREE.Line(
      track(new THREE.BufferGeometry().setFromPoints(haloPoints)),
      track(new THREE.LineBasicMaterial({ color: PAPER, transparent: true, opacity: 0.22 })),
    );
    halo.rotation.x = Math.PI / 2.6;
    group.add(halo);

    type AgentRig = {
      def: AgentDef;
      node: THREE.Mesh;
      shell: THREE.Mesh;
      line: THREE.Line;
      linePositions: Float32Array;
      packets: THREE.Mesh[];
      position: THREE.Vector3;
      scale: number;
    };

    const rigs: AgentRig[] = AGENTS.map((def) => {
      // Faint orbit ring for this agent.
      const ringPoints: THREE.Vector3[] = [];
      const tmp = new THREE.Vector3();
      for (let i = 0; i <= 128; i += 1) {
        ringPoints.push(orbitPoint(def.radius, (i / 128) * Math.PI * 2, tmp).clone());
      }
      const ring = new THREE.Line(
        track(new THREE.BufferGeometry().setFromPoints(ringPoints)),
        track(new THREE.LineBasicMaterial({ color: PAPER, transparent: true, opacity: 0.13 })),
      );
      group.add(ring);

      const node = new THREE.Mesh(
        track(new THREE.SphereGeometry(def.size, 24, 24)),
        track(new THREE.MeshBasicMaterial({ color: PAPER })),
      );
      const shell = new THREE.Mesh(
        track(new THREE.IcosahedronGeometry(def.size * 1.9, 0)),
        track(
          new THREE.MeshBasicMaterial({
            color: PAPER,
            wireframe: true,
            transparent: true,
            opacity: 0.35,
          }),
        ),
      );
      group.add(node, shell);

      const linePositions = new Float32Array(6);
      const lineGeometry = track(new THREE.BufferGeometry());
      lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
      const line = new THREE.Line(
        lineGeometry,
        track(new THREE.LineBasicMaterial({ color: PAPER, transparent: true, opacity: 0.28 })),
      );
      group.add(line);

      // Two message packets per agent, travelling in opposite directions.
      const packets = [0, 0.5].map(() => {
        const packet = new THREE.Mesh(
          track(new THREE.SphereGeometry(0.055, 12, 12)),
          track(new THREE.MeshBasicMaterial({ color: SIGNAL })),
        );
        group.add(packet);
        return packet;
      });

      return {
        def,
        node,
        shell,
        line,
        linePositions,
        packets,
        position: new THREE.Vector3(),
        scale: 1,
      };
    });

    // Pointer parallax and a gentle scroll tilt.
    let pointerX = 0;
    let pointerY = 0;
    let scrollTilt = 0;
    const onPointerMove = (event: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      pointerY = ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    };
    const onPointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
    };
    const onScroll = () => {
      const rect = mount.getBoundingClientRect();
      const centre = rect.top + rect.height / 2;
      const offset = (centre - window.innerHeight / 2) / Math.max(window.innerHeight, 1);
      scrollTilt = THREE.MathUtils.clamp(offset, -1, 1) * 0.14;
    };
    mount.addEventListener('pointermove', onPointerMove);
    mount.addEventListener('pointerleave', onPointerLeave);
    if (!reduce) {
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    const resize = () => {
      const width = mount.clientWidth || 1;
      const height = mount.clientHeight || 1;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // Pull back on narrow panels so the outer orbit still fits.
      camera.position.z = camera.aspect < 1 ? 10.5 : 7.4;
      camera.updateProjectionMatrix();
    };
    resize();
    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduce) renderOnceRef.current?.();
    });
    resizeObserver.observe(mount);

    let elapsed = reduce ? 1.6 : 0;
    let lastTime = 0;
    let rafId = 0;
    let running = false;

    const renderFrame = () => {
      const highlighted = highlightRef.current;
      coreShell.rotation.y = elapsed * 0.25;
      coreShell.rotation.x = elapsed * 0.12;
      halo.rotation.z = elapsed * 0.08;
      const pulse = 1 + Math.sin(elapsed * 2.2) * 0.06;
      coreInner.scale.setScalar(reduce ? 1 : pulse);

      for (const rig of rigs) {
        const { def } = rig;
        const angle = def.phase + elapsed * def.speed;
        orbitPoint(def.radius, angle, rig.position);
        rig.position.y += reduce ? 0 : Math.sin(elapsed * 0.9 + def.phase) * 0.05;
        rig.node.position.copy(rig.position);
        rig.shell.position.copy(rig.position);
        rig.shell.rotation.y = elapsed * 0.6 + def.phase;
        rig.shell.rotation.x = elapsed * 0.35;

        const isActive = def.id === highlighted;
        const targetScale = isActive ? 1.55 : 1;
        rig.scale += (targetScale - rig.scale) * (reduce ? 1 : 0.12);
        rig.node.scale.setScalar(rig.scale);
        rig.shell.scale.setScalar(rig.scale);
        (rig.node.material as THREE.MeshBasicMaterial).color.setHex(isActive ? SIGNAL : PAPER);
        (rig.shell.material as THREE.MeshBasicMaterial).opacity = isActive ? 0.85 : 0.35;
        (rig.shell.material as THREE.MeshBasicMaterial).color.setHex(isActive ? SIGNAL : PAPER);

        rig.linePositions[0] = 0;
        rig.linePositions[1] = 0;
        rig.linePositions[2] = 0;
        rig.linePositions[3] = rig.position.x;
        rig.linePositions[4] = rig.position.y;
        rig.linePositions[5] = rig.position.z;
        (rig.line.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
        const lineMaterial = rig.line.material as THREE.LineBasicMaterial;
        lineMaterial.color.setHex(isActive ? SIGNAL : PAPER);
        lineMaterial.opacity = isActive ? 0.95 : 0.28;

        rig.packets.forEach((packet, index) => {
          const travel = (elapsed * 0.28 + def.phase * 0.13 + index * 0.5) % 1;
          // Packet 0 flies out to the agent, packet 1 flies back to core.
          const t = index === 0 ? travel : 1 - travel;
          packet.position.copy(rig.position).multiplyScalar(reduce ? 0.5 : t);
          packet.scale.setScalar(isActive ? 1.7 : 1);
          packet.visible = !reduce || index === 0;
        });
      }

      group.rotation.y += (pointerX * 0.22 - group.rotation.y) * (reduce ? 1 : 0.05);
      const targetX = -pointerY * 0.14 + scrollTilt;
      group.rotation.x += (targetX - group.rotation.x) * (reduce ? 1 : 0.05);

      renderer.render(scene, camera);
    };

    renderOnceRef.current = renderFrame;

    const tick = (time: number) => {
      if (!running) return;
      if (lastTime) elapsed += Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;
      renderFrame();
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reduce) return;
      running = true;
      lastTime = 0;
      rafId = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };

    if (reduce) {
      renderFrame();
    }

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) start();
        else stop();
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(mount);

    return () => {
      stop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      mount.removeEventListener('pointermove', onPointerMove);
      mount.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      renderOnceRef.current = null;
      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const material = (mesh as THREE.Mesh).material as
          | THREE.Material
          | THREE.Material[]
          | undefined;
        if (Array.isArray(material)) material.forEach((m) => m.dispose());
        else material?.dispose();
      });
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [reduce]);

  return (
    <div className={`grid min-w-0 border border-ink bg-ink text-paper lg:grid-cols-12 ${className}`}>
      <div className="relative min-w-0 lg:col-span-8">
        <div className="flex items-center justify-between gap-4 border-b border-paper/15 px-5 py-3 md:px-7">
          <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-paper/60">
            <span className="text-signal">Sample demo</span>
            <span className="mx-2 text-paper/30">/</span>
            Agent swarm
          </p>
          <p className="hidden items-center gap-2 font-kicker text-[11px] uppercase tracking-[0.14em] text-paper/45 sm:flex">
            <MousePointer2 className="h-3.5 w-3.5 text-signal" aria-hidden />
            Move to look around
          </p>
        </div>

        <div
          ref={mountRef}
          className="relative h-[340px] w-full overflow-hidden sm:h-[440px] lg:h-[540px]"
          role="img"
          aria-label="Animated diagram of five sample agents orbiting a shared core, passing messages back and forth."
        >
          {webglFailed && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
              <Orbit className="h-8 w-8 text-signal" aria-hidden />
              <p className="max-w-sm font-display text-lg font-bold tracking-tight">
                The 3D swarm could not start on this device.
              </p>
              <p className="max-w-sm text-sm leading-relaxed text-paper/65">
                The idea still holds: a Planner, Researcher, Writer, Reviewer and Tools agent
                share one core and pass work between them. Pick a role to read what each one does.
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-paper/15 px-5 py-3 md:px-7">
          <span className="flex items-center gap-2 font-kicker text-[11px] uppercase tracking-[0.14em] text-paper/55">
            <span className="h-2 w-2 bg-signal" aria-hidden />
            Message packet
          </span>
          <span className="flex items-center gap-2 font-kicker text-[11px] uppercase tracking-[0.14em] text-paper/55">
            <span className="h-2 w-2 border border-paper/70" aria-hidden />
            Specialist agent
          </span>
          <span className="font-kicker text-[11px] uppercase tracking-[0.14em] text-paper/60">
            Illustrative scene, not a live system
          </span>
        </div>
      </div>

      <div className="flex min-w-0 flex-col border-t border-paper/15 lg:col-span-4 lg:border-l lg:border-t-0">
        <div className="px-5 py-6 md:px-7 md:py-7">
          <h3 className="font-display text-2xl font-bold leading-tight tracking-tight md:text-3xl">
            One goal, a small team of{' '}
            <span className="font-serif font-normal italic text-signal">agents.</span>
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-paper/65">
            Each agent has one job and hands work to the next through a shared core, so you can
            see, approve and audit every step.
          </p>
        </div>

        <div
          className="grid grid-cols-2 gap-px border-y border-paper/15 bg-paper/15 sm:grid-cols-3 lg:grid-cols-1"
          role="group"
          aria-label="Choose an agent role"
          onMouseLeave={() => setHoveredId(null)}
        >
          {AGENTS.map((agent, index) => {
            const isActive = agent.id === highlightId;
            return (
              <button
                key={agent.id}
                type="button"
                aria-pressed={selectedId === agent.id}
                onClick={() => setSelectedId(agent.id)}
                onMouseEnter={() => setHoveredId(agent.id)}
                onFocus={() => setHoveredId(agent.id)}
                onBlur={() => setHoveredId(null)}
                className={`min-w-0 px-4 py-3 text-left transition-colors md:px-5 ${
                  index === AGENTS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                } ${isActive ? 'bg-paper text-ink' : 'bg-ink text-paper hover:bg-paper/10'}`}
              >
                <span className="flex items-baseline gap-2">
                  <span
                    className={`font-kicker text-[10px] uppercase tracking-[0.16em] ${
                      isActive ? 'text-signal' : 'text-paper/45'
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <span className="truncate font-display text-base font-bold tracking-tight">
                    {agent.name}
                  </span>
                </span>
                <span
                  className={`mt-0.5 block text-[12px] leading-snug ${
                    isActive ? 'text-ink/65' : 'text-paper/55'
                  }`}
                >
                  {agent.role}
                </span>
              </button>
            );
          })}
        </div>

        <div className="min-h-[132px] px-5 py-5 md:px-7" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-signal">
                {active.name}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-paper/75">{active.detail}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
