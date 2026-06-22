import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Icosahedron, Torus, Sphere } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh } from "three";

function Knot() {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.3;
    ref.current.rotation.y = state.clock.elapsedTime * 0.4;
    const m = state.mouse;
    ref.current.position.x = m.x * 0.5;
    ref.current.position.y = m.y * 0.3;
  });
  return (
    <Icosahedron ref={ref} args={[1.4, 1]}>
      <MeshDistortMaterial
        color="#ef4444"
        emissive="#7f1d1d"
        emissiveIntensity={0.6}
        roughness={0.2}
        metalness={0.8}
        distort={0.45}
        speed={2}
      />
    </Icosahedron>
  );
}

function Ring({ y, color, scale = 1 }: { y: number; color: string; scale?: number }) {
  const ref = useRef<Mesh>(null);
  useFrame((s) => {
    if (!ref.current) return;
    ref.current.rotation.x = s.clock.elapsedTime * 0.4;
    ref.current.rotation.z = s.clock.elapsedTime * 0.2;
  });
  return (
    <Float speed={2} floatIntensity={2}>
      <Torus ref={ref} args={[2.5 * scale, 0.02, 16, 100]} position={[0, y, -2]}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} />
      </Torus>
    </Float>
  );
}

function Particles() {
  const ref = useRef<Mesh>(null);
  useFrame((s) => {
    if (ref.current) ref.current.rotation.y = s.clock.elapsedTime * 0.05;
  });
  return (
    <group ref={ref as never}>
      {Array.from({ length: 40 }).map((_, i) => {
        const a = (i / 40) * Math.PI * 2;
        const r = 3 + (i % 4) * 0.4;
        return (
          <Sphere key={i} args={[0.04, 8, 8]} position={[Math.cos(a) * r, Math.sin(a * 2) * 0.8, Math.sin(a) * r]}>
            <meshStandardMaterial color="#67e8f9" emissive="#22d3ee" emissiveIntensity={2} />
          </Sphere>
        );
      })}
    </group>
  );
}

export function Scene3D() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={[1, 2]}>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#ef4444" />
      <pointLight position={[-5, -3, -5]} intensity={1.5} color="#b91c1c" />
      <Float speed={1.5} rotationIntensity={1} floatIntensity={1.5}>
        <Knot />
      </Float>
      <Ring y={0} color="#ef4444" />
      <Ring y={0.5} color="#f87171" scale={1.15} />
      <Ring y={-0.5} color="#7f1d1d" scale={1.3} />
      <Particles />
    </Canvas>
  );
}