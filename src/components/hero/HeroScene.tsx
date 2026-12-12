"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { BARS, NODE, heroState } from "./state";

const U = 100; // px → world units
const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

function Stack({ theme }: { theme: "dark" | "light" }) {
  const group = useRef<THREE.Group>(null);
  const bars = useRef<(THREE.Mesh | null)[]>([]);
  const node = useRef<THREE.Group>(null);
  const halo = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();

  // Two arrangements per bar: A = the logo exactly, B = flat plates stacked into a system.
  const states = useMemo(() => BARS.map((b, i) => ({
    a: new THREE.Vector3((b.cx - 512) / U, (512 - b.cy) / U, 0),
    b: new THREE.Vector3(-3.4 + b.w / U / 2, 2.5 - i * 1.3, 0),
  })), []);
  const nodeA = new THREE.Vector3((NODE.cx - 512) / U, 0, 0);
  const nodeB = new THREE.Vector3(-3.4 + 0.5, 3.7, 0);
  const tmp = new THREE.Vector3();

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const p = heroState.p;
    const wide = viewport.aspect > 1.1;
    const g = group.current!;
    // Whole-mark motion: drifts right of the headline, then tilts to show the stack in perspective.
    const k = smooth(p);
    const scale = (wide ? 0.5 : Math.min(0.3, viewport.width / 11)) * (1 - 0.1 * k);
    g.scale.setScalar(scale);
    const targetX = wide ? THREE.MathUtils.lerp(viewport.width * 0.25, viewport.width * 0.2, k) : 0;
    const targetY = wide ? -0.25 * k : viewport.height * (0.28 - 0.07 * k);
    g.position.x = THREE.MathUtils.damp(g.position.x, targetX, 4, dt);
    g.position.y = THREE.MathUtils.damp(g.position.y, targetY, 4, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, THREE.MathUtils.lerp(0, 0.5, k) - state.pointer.y * 0.12, 4, dt);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, THREE.MathUtils.lerp(0, -0.72, k) + state.pointer.x * 0.22, 4, dt);

    BARS.forEach((_, i) => {
      const m = bars.current[i];
      if (!m) return;
      // Bars leave the logo one after another, top first.
      const local = smooth(clamp01((p - i * 0.07) / 0.6));
      tmp.lerpVectors(states[i].a, states[i].b, local);
      tmp.y += Math.sin(t * 0.9 + i * 1.3) * 0.06 * (1 - local * 0.5);
      tmp.z = Math.sin(local * Math.PI) * (1.4 - i * 0.25); // arc out of the plane while travelling
      m.position.copy(tmp);
      m.scale.set(1, THREE.MathUtils.lerp(1, 0.34, local), THREE.MathUtils.lerp(1, 3.2, local));
      m.rotation.z = Math.sin(local * Math.PI) * (i % 2 ? 0.18 : -0.18);
    });

    const nk = smooth(clamp01((p - 0.3) / 0.6));
    node.current!.position.lerpVectors(nodeA, nodeB, nk);
    node.current!.position.y += Math.sin(t * 1.4) * 0.08;
    const pulse = 1 + Math.sin(t * 2.2) * 0.06;
    halo.current!.scale.setScalar((NODE.halo / NODE.r) * pulse);
  });

  return (
    <group ref={group}>
      {BARS.map((b, i) => (
        <RoundedBox key={i} ref={(m: THREE.Mesh | null) => { bars.current[i] = m; }} args={[b.w / U, 1.2, 1.0]} radius={0.48} smoothness={8}>
          <meshPhysicalMaterial color={theme === "dark" ? b.dark : b.light} roughness={0.22} metalness={0.05} clearcoat={1} clearcoatRoughness={0.08} />
        </RoundedBox>
      ))}
      <group ref={node}>
        <mesh>
          <sphereGeometry args={[NODE.r / U, 48, 48]} />
          <meshPhysicalMaterial color={theme === "dark" ? "#22d3ee" : "#06b6d4"} emissive={theme === "dark" ? "#22d3ee" : "#06b6d4"} emissiveIntensity={0.55} roughness={0.15} clearcoat={1} />
        </mesh>
        <mesh ref={halo}>
          <sphereGeometry args={[NODE.r / U, 48, 48]} />
          <meshBasicMaterial color={theme === "dark" ? "#22d3ee" : "#06b6d4"} transparent opacity={0.16} depthWrite={false} />
        </mesh>
      </group>
    </group>
  );
}

export default function HeroScene({ theme, active }: { theme: "dark" | "light"; active: boolean }) {
  return (
    <Canvas frameloop={active ? "always" : "never"} dpr={[1, 1.75]} camera={{ position: [0, 0, 14], fov: 32 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
      <ambientLight intensity={theme === "dark" ? 0.35 : 0.7} />
      <directionalLight position={[4, 6, 8]} intensity={1.4} />
      <directionalLight position={[-6, -2, 4]} intensity={0.4} color="#8b7cf8" />
      {/* Studio lighting built from light panels: no external HDR download. */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 5, 6]} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={1.6} position={[-6, 0, 3]} rotation-y={Math.PI / 2.5} scale={[6, 8, 1]} color="#a5b4fc" />
        <Lightformer form="rect" intensity={1.6} position={[6, -1, 3]} rotation-y={-Math.PI / 2.5} scale={[6, 8, 1]} color="#67e8f9" />
        <Lightformer form="ring" intensity={2} position={[0, -6, 2]} scale={4} />
      </Environment>
      <Stack theme={theme} />
    </Canvas>
  );
}
