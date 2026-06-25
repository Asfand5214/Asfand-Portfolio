import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useStore } from "../store";

// one camera keyframe per section, framing each morph shape
const KEYS: { pos: [number, number, number]; target: [number, number, number] }[] = [
  { pos: [0, 0.2, 8.6], target: [0, 0, 0] }, // hero — globe
  { pos: [2.2, 0.6, 9.0], target: [0.3, 0, 0] }, // about — scatter
  { pos: [-2.4, 0.4, 9.6], target: [0, 0.2, 0] }, // work — helix
  { pos: [0, 0.8, 12.5], target: [0, 0, 0] }, // projects — neural (wide)
  { pos: [2.6, 0.5, 10.5], target: [0, 0, 0] }, // skills — constellation
  { pos: [0, 0, 8.2], target: [0, 0, 0] }, // contact — home
];

function sample(arr: number[][], t: number) {
  const n = arr.length - 1;
  const f = Math.min(Math.max(t, 0), 1) * n;
  const i = Math.floor(f);
  const j = Math.min(i + 1, n);
  const k = f - i;
  const s = k * k * (3 - 2 * k);
  return arr[i].map((v, idx) => v + (arr[j][idx] - v) * s);
}

export default function CameraRig() {
  const { camera } = useThree();
  const tmpPos = useRef(new THREE.Vector3());
  const tmpTarget = useRef(new THREE.Vector3());

  const positions = KEYS.map((k) => k.pos);
  const targets = KEYS.map((k) => k.target);

  useFrame(() => {
    const { scroll, mouse } = useStore.getState();
    const p = sample(positions, scroll);
    const t = sample(targets, scroll);

    const depth = THREE.MathUtils.mapLinear(p[2], 8, 12.5, 0.5, 1.1);
    tmpPos.current.set(p[0] + mouse.x * depth, p[1] + mouse.y * depth * 0.7, p[2]);
    tmpTarget.current.set(t[0], t[1], t[2]);

    camera.position.lerp(tmpPos.current, 0.06);
    camera.lookAt(tmpTarget.current);
  });

  return null;
}
