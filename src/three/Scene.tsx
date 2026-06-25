import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { Preload } from "@react-three/drei";
import Galaxy from "./Galaxy";
import MorphField from "./MorphField";
import CameraRig from "./CameraRig";
import { useStore } from "../store";

function Ready() {
  useStore.getState().setReady(true);
  return null;
}

export default function Scene() {
  return (
    <Canvas
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
      }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
      camera={{ position: [0, 0.5, 9], fov: 50, near: 0.1, far: 400 }}
    >
      <color attach="background" args={["#15120d"]} />
      <fog attach="fog" args={["#15120d", 26, 80]} />

      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 3, 5]} intensity={1.5} color="#ffeacb" />
      <pointLight position={[-4, 1, 3]} intensity={0.7} distance={26} color="#c8a86e" />

      <Suspense fallback={null}>
        <Galaxy />
        <MorphField />
        <Preload all />
        <Ready />
      </Suspense>

      <CameraRig />

      <EffectComposer multisampling={0}>
        <Bloom intensity={0.35} luminanceThreshold={0.5} luminanceSmoothing={0.55} mipmapBlur />
        <Vignette eskil={false} offset={0.32} darkness={0.7} />
      </EffectComposer>
    </Canvas>
  );
}
