import { useEffect, useRef, useState } from 'react';
import { useReducedMotion, type MotionValue } from 'framer-motion';
import * as THREE from 'three';

/**
 * "Agent network" — plain Three.js, lazy-loaded by the parent section.
 * Nodes on a sphere wired to their nearest neighbours (your tools), an
 * orange bridge arc orbiting it with a travelling agent node. Rotation and
 * scale are fed by Framer Motion scroll progress; the pointer adds parallax.
 * DPR capped, pauses off-screen, static frame under prefers-reduced-motion.
 */
export default function AgentSphere({
  progress,
  className = '',
}: {
  progress?: MotionValue<number>;
  className?: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      setFailed(true);
      return;
    }
    const mobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 9.6;

    const group = new THREE.Group();
    scene.add(group);
    const R = 2.35;
    const COUNT = mobile ? 200 : 420;

    // Fibonacci sphere of tool-nodes
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const pts: THREE.Vector3[] = [];
    const paper = new THREE.Color('#f7f7f5');
    const signal = new THREE.Color('#ff6a13');
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const rad = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      const p = new THREE.Vector3(Math.cos(theta) * rad * R, y * R, Math.sin(theta) * rad * R);
      pts.push(p);
      positions.set([p.x, p.y, p.z], i * 3);
      const c = i % 9 === 0 ? signal : paper;
      colors.set([c.r, c.g, c.b], i * 3);
    }
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    nodeGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const nodeMat = new THREE.PointsMaterial({
      size: mobile ? 0.055 : 0.045, vertexColors: true, transparent: true, opacity: 0.95,
      sizeAttenuation: true, depthWrite: false,
    });
    group.add(new THREE.Points(nodeGeo, nodeMat));

    // Wires to nearest neighbours
    const linePos: number[] = [];
    const maxDist = mobile ? 0.78 : 0.62;
    for (let i = 0; i < COUNT; i++) {
      let linked = 0;
      for (let j = i + 1; j < COUNT && linked < 3; j++) {
        if (pts[i].distanceTo(pts[j]) < maxDist) {
          linePos.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
          linked++;
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(linePos), 3));
    const lineMat = new THREE.LineBasicMaterial({ color: 0xf7f7f5, transparent: true, opacity: 0.16 });
    group.add(new THREE.LineSegments(lineGeo, lineMat));

    // Faint core
    const coreGeo = new THREE.IcosahedronGeometry(R * 0.62, 1);
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xff6a13, wireframe: true, transparent: true, opacity: 0.14 });
    const core = new THREE.Mesh(coreGeo, coreMat);
    group.add(core);

    // Orange bridge arc + travelling agent node
    const arcGroup = new THREE.Group();
    arcGroup.rotation.set(1.15, 0, -0.35);
    group.add(arcGroup);
    const arcPts: THREE.Vector3[] = [];
    const ARC_R = R * 1.28;
    for (let i = 0; i <= 128; i++) {
      const a = (i / 128) * Math.PI * 2;
      arcPts.push(new THREE.Vector3(Math.cos(a) * ARC_R, Math.sin(a) * ARC_R, 0));
    }
    const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPts);
    const arcMat = new THREE.LineBasicMaterial({ color: 0xff6a13, transparent: true, opacity: 0.75 });
    arcGroup.add(new THREE.Line(arcGeo, arcMat));
    const agentGeo = new THREE.SphereGeometry(0.06, 20, 20);
    const agentMat = new THREE.MeshBasicMaterial({ color: 0xff6a13 });
    const agent = new THREE.Mesh(agentGeo, agentMat);
    arcGroup.add(agent);
    const haloGeo = new THREE.SphereGeometry(0.115, 20, 20);
    const haloMat = new THREE.MeshBasicMaterial({ color: 0xff6a13, transparent: true, opacity: 0.18 });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    arcGroup.add(halo);

    const resize = () => {
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    let mx = 0, my = 0, tx = 0, ty = 0;
    const onPointer = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (!reduce && !mobile) window.addEventListener('pointermove', onPointer, { passive: true });

    let raf = 0;
    let visible = true;
    const clock = new THREE.Clock();
    const render = () => {
      const t = clock.getElapsedTime();
      const p = progress ? progress.get() : 0;
      mx += (tx - mx) * 0.045;
      my += (ty - my) * 0.045;
      group.rotation.y = t * 0.07 + p * 2.4 + mx * 0.35;
      group.rotation.x = 0.18 + my * 0.22 - p * 0.25;
      const s = 0.94 + p * 0.14;
      group.scale.setScalar(s);
      core.rotation.y = -t * 0.12;
      core.rotation.x = t * 0.05;
      const a = t * 0.45;
      agent.position.set(Math.cos(a) * ARC_R, Math.sin(a) * ARC_R, 0);
      halo.position.copy(agent.position);
      const pulse = 1 + Math.sin(t * 3) * 0.25;
      halo.scale.setScalar(pulse);
      renderer.render(scene, camera);
    };
    const loop = () => {
      if (visible) render();
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.02 });
    io.observe(host);

    if (reduce) {
      render(); // one static frame
    } else {
      loop();
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onPointer);
      [nodeGeo, lineGeo, coreGeo, arcGeo, agentGeo, haloGeo].forEach((g) => g.dispose());
      [nodeMat, lineMat, coreMat, arcMat, agentMat, haloMat].forEach((m) => m.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [progress, reduce]);

  if (failed) {
    // WebGL unavailable: quiet concentric rings, copy still carries the section.
    return (
      <div className={`relative ${className}`} aria-hidden>
        {[100, 72, 46].map((s) => (
          <div key={s} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-paper/25"
            style={{ width: `${s}%`, aspectRatio: '1' }} />
        ))}
        <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal" />
      </div>
    );
  }
  return <div ref={hostRef} className={className} aria-hidden />;
}
