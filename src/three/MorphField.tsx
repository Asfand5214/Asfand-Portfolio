import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useStore } from "../store";

const N = 4500;
const golden = Math.PI * (3 - Math.sqrt(5));

function gauss() {
  let u = 0,
    v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function shapeGlobe() {
  const a = new Float32Array(N * 3);
  const R = 2.6;
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = golden * i;
    a[i * 3] = Math.cos(t) * r * R;
    a[i * 3 + 1] = y * R;
    a[i * 3 + 2] = Math.sin(t) * r * R;
  }
  return a;
}

function shapeScatter() {
  const a = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const x = gauss() * 2.4;
    const z = gauss() * 2.4;
    const y = gauss() * 1.2 + x * 0.35 - z * 0.2;
    a[i * 3] = x;
    a[i * 3 + 1] = y;
    a[i * 3 + 2] = z;
  }
  return a;
}

function shapeHelix() {
  const a = new Float32Array(N * 3);
  const turns = 5;
  const height = 6.4;
  for (let i = 0; i < N; i++) {
    const t = i / N;
    const ang = t * turns * Math.PI * 2;
    const r = 1.7 + (Math.random() - 0.5) * 0.35;
    a[i * 3] = Math.cos(ang) * r;
    a[i * 3 + 1] = t * height - height / 2 + (Math.random() - 0.5) * 0.15;
    a[i * 3 + 2] = Math.sin(ang) * r;
  }
  return a;
}

function shapeNeural() {
  const a = new Float32Array(N * 3);
  const layers = 4;
  const per = Math.ceil(N / layers);
  for (let i = 0; i < N; i++) {
    const L = Math.floor(i / per);
    const idx = i % per;
    const cols = Math.ceil(Math.sqrt(per));
    const row = Math.floor(idx / cols);
    const col = idx % cols;
    a[i * 3] = (L / (layers - 1) - 0.5) * 8;
    a[i * 3 + 1] = (row / cols - 0.5) * 5 + (Math.random() - 0.5) * 0.2;
    a[i * 3 + 2] = (col / cols - 0.5) * 5 + (Math.random() - 0.5) * 0.2;
  }
  return a;
}

function shapeConstellation() {
  const a = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = golden * i * 1.13;
    const rad = 3.2 + Math.pow(Math.random(), 2) * 1.6;
    a[i * 3] = Math.cos(t) * r * rad;
    a[i * 3 + 1] = y * rad;
    a[i * 3 + 2] = Math.sin(t) * r * rad;
  }
  return a;
}

function shapeHome() {
  const a = new Float32Array(N * 3);
  const R = 2.1;
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = golden * i;
    a[i * 3] = Math.cos(t) * r * R;
    a[i * 3 + 1] = y * R;
    a[i * 3 + 2] = Math.sin(t) * r * R;
  }
  return a;
}

function makeDotTexture() {
  const s = 64;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.45, "rgba(255,255,255,0.5)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

function smoothstep(k: number) {
  k = Math.min(Math.max(k, 0), 1);
  return k * k * (3 - 2 * k);
}

export default function MorphField() {
  const points = useRef<THREE.Points>(null);
  const tex = useMemo(() => makeDotTexture(), []);

  const shapes = useMemo(
    () => [
      shapeGlobe(),
      shapeScatter(),
      shapeHelix(),
      shapeNeural(),
      shapeConstellation(),
      shapeHome(),
    ],
    []
  );

  const current = useMemo(() => new Float32Array(shapes[0]), [shapes]);
  const stagger = useMemo(() => {
    const s = new Float32Array(N);
    for (let i = 0; i < N; i++) s[i] = Math.random() * 0.35;
    return s;
  }, []);
  // per-particle depth factor → particles respond to the cursor by different
  // amounts, producing a lively parallax instead of a flat shift
  const depth = useMemo(() => {
    const d = new Float32Array(N);
    for (let i = 0; i < N; i++) d[i] = 0.3 + Math.random() * 0.7;
    return d;
  }, []);
  const excite = useRef(0); // ramps up while a project is hovered
  const swirl = useRef(0); // eased cursor x for a gentle rotation lean

  const colors = useMemo(() => {
    const c = new Float32Array(N * 3);
    const gold = new THREE.Color("#d9b878");
    const cream = new THREE.Color("#efe6d2");
    const clay = new THREE.Color("#bb8d6e");
    const tmp = new THREE.Color();
    for (let i = 0; i < N; i++) {
      const m = i / N;
      tmp.copy(m < 0.5 ? gold : clay).lerp(cream, Math.random() * 0.6);
      c[i * 3] = tmp.r;
      c[i * 3 + 1] = tmp.g;
      c[i * 3 + 2] = tmp.b;
    }
    return c;
  }, []);

  const tmpA = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, dt) => {
    const geo = points.current?.geometry;
    if (!geo) return;
    const { scroll, mouse, hoverProject } = useStore.getState();
    const f = scroll * (shapes.length - 1);
    const i = Math.floor(f);
    const j = Math.min(i + 1, shapes.length - 1);
    const k = f - i;
    const A = shapes[i];
    const B = shapes[j];
    const time = state.clock.elapsedTime;

    // ease the interactive drivers
    excite.current += ((hoverProject ? 1 : 0) - excite.current) * Math.min(dt * 4, 1);
    swirl.current += (mouse.x - swirl.current) * Math.min(dt * 3, 1);
    const mx = mouse.x * 0.55; // cursor pull, world units
    const my = mouse.y * 0.55;
    const wob = 0.04 + excite.current * 0.06; // field "breathes" on hover

    const arr = geo.attributes.position.array as Float32Array;
    for (let p = 0; p < N; p++) {
      const o = p * 3;
      const kk = smoothstep((k - stagger[p]) / (1 - stagger[p] + 0.0001));
      const df = depth[p];
      tmpA.set(
        A[o] + (B[o] - A[o]) * kk + mx * df,
        A[o + 1] + (B[o + 1] - A[o + 1]) * kk + my * df,
        A[o + 2] + (B[o + 2] - A[o + 2]) * kk
      );
      tmpA.x += Math.sin(time * 0.6 + p) * wob;
      tmpA.y += Math.cos(time * 0.5 + p * 1.3) * wob;

      arr[o] += (tmpA.x - arr[o]) * 0.12;
      arr[o + 1] += (tmpA.y - arr[o + 1]) * 0.12;
      arr[o + 2] += (tmpA.z - arr[o + 2]) * 0.12;
    }
    geo.attributes.position.needsUpdate = true;

    if (points.current) {
      points.current.rotation.y = time * 0.03 + swirl.current * 0.25;
      // a subtle brightness lift when the user is engaging with a project
      const m = points.current.material as THREE.PointsMaterial;
      m.opacity = 0.92 + excite.current * 0.08;
      m.size = 0.055 + excite.current * 0.015;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={N} array={current} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={N} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        map={tex}
        vertexColors
        transparent
        opacity={0.92}
        alphaTest={0.01}
        depthWrite={false}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
