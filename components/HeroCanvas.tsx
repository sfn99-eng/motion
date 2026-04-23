"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState, useEffect } from "react";
import type { Mesh, PointLight } from "three";

function Knot() {
  const ref = useRef<Mesh>(null);
  const lightRef = useRef<PointLight>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const time = useRef(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;
    time.current += delta;

    ref.current.rotation.x += delta * 0.12;
    ref.current.rotation.y += delta * 0.18;

    const floatY = Math.sin(time.current * 0.6) * 0.08;
    const floatX = Math.cos(time.current * 0.4) * 0.04;

    const tx = mouse.current.x * 0.35 + floatX;
    const ty = -mouse.current.y * 0.35 + floatY;
    ref.current.position.x += (tx - ref.current.position.x) * 0.04;
    ref.current.position.y += (ty - ref.current.position.y) * 0.04;

    if (lightRef.current) {
      lightRef.current.position.x += (mouse.current.x * 3 - lightRef.current.position.x) * 0.03;
      lightRef.current.position.y += (-mouse.current.y * 2 - lightRef.current.position.y) * 0.03;
    }
  });

  return (
    <>
      <mesh ref={ref}>
        <torusKnotGeometry args={[1.1, 0.32, 200, 28]} />
        <meshStandardMaterial
          color="#f0ede8"
          metalness={1}
          roughness={0.12}
          emissive="#c8ff00"
          emissiveIntensity={0.06}
        />
      </mesh>
      <pointLight
        ref={lightRef}
        position={[2, 1, 3]}
        intensity={0.8}
        color="#c8ff00"
        distance={12}
        decay={2}
      />
    </>
  );
}

export default function HeroCanvas() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready) return null;

  return (
    <Canvas
      camera={{ position: [0, 0, 4.5], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <directionalLight position={[-5, -3, -5]} intensity={0.3} color="#c8ff00" />
      <Knot />
    </Canvas>
  );
}
