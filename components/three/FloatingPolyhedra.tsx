"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useInView } from "./useInView";
import { useScrollProgress } from "./useScrollProgress";

type FloatingPolyhedraProps = {
  className?: string;
};

const COLORS = ["#5b7dff", "#9d6bff", "#ff6ec4"] as const;

const SHAPE_DEFS = [
  { geometry: () => new THREE.IcosahedronGeometry(0.55, 0), color: COLORS[0], radius: 1.3, speed: 0.22, height: 0.3 },
  { geometry: () => new THREE.OctahedronGeometry(0.42, 0), color: COLORS[1], radius: 1.0, speed: -0.3, height: -0.4 },
  { geometry: () => new THREE.TetrahedronGeometry(0.36, 0), color: COLORS[2], radius: 0.85, speed: 0.36, height: 0.15 },
];

function PolyCluster({
  progressRef,
  pointerRef,
  reduceMotion,
}: {
  progressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reduceMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const tiltRef = useRef({ x: 0, y: 0 });
  const shapesRef = useRef<(THREE.Mesh | null)[]>([]);

  const shapes = useMemo(() => SHAPE_DEFS.map((s) => ({ ...s, geometry: s.geometry() })), []);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const progress = progressRef.current;
    const idleSpeed = reduceMotion ? 0 : 0.12;

    tiltRef.current.x += (pointerRef.current.y * 0.3 - tiltRef.current.x) * Math.min(1, delta * 3);
    tiltRef.current.y += (pointerRef.current.x * 0.3 - tiltRef.current.y) * Math.min(1, delta * 3);

    group.rotation.y += delta * (idleSpeed + progress * 0.4) + tiltRef.current.y * delta;
    group.rotation.x = tiltRef.current.x + progress * 0.2;
    group.rotation.z = tiltRef.current.y * 0.4;

    const t = state.clock.elapsedTime;
    shapesRef.current.forEach((mesh, i) => {
      if (!mesh) return;
      const s = shapes[i];
      mesh.position.set(
        Math.cos(t * s.speed + i * 2.1) * s.radius,
        s.height + Math.sin(t * s.speed * 1.3 + i) * 0.2,
        Math.sin(t * s.speed + i * 2.1) * s.radius
      );
      if (!reduceMotion) {
        mesh.rotation.x += delta * 0.3;
        mesh.rotation.y += delta * 0.22;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {shapes.map((s, i) => (
        <mesh
          key={i}
          ref={(el) => {
            shapesRef.current[i] = el;
          }}
          geometry={s.geometry}
        >
          <meshBasicMaterial color={s.color} wireframe transparent opacity={0.75} />
        </mesh>
      ))}
    </group>
  );
}

function Scene({
  progressRef,
  pointerRef,
}: {
  progressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const [reduceMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  return (
    <Canvas
      className="!absolute !inset-0"
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0, 4.2], fov: 45 }}
    >
      <PolyCluster progressRef={progressRef} pointerRef={pointerRef} reduceMotion={reduceMotion} />
    </Canvas>
  );
}

/**
 * Small decorative 3D accent — a cluster of low-poly wireframe shapes orbiting
 * a shared pivot. Cheap enough (a handful of primitive meshes, no
 * post-processing) to drop into multiple sections. Only mounts its Canvas
 * (and WebGL context) while scrolled near the viewport.
 */
export default function FloatingPolyhedra({ className = "" }: FloatingPolyhedraProps) {
  const { ref, inView } = useInView<HTMLDivElement>("250px");
  const progressRef = useScrollProgress(ref);
  const pointerRef = useRef({ x: 0, y: 0 });

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
    };
  }

  function handlePointerLeave() {
    pointerRef.current = { x: 0, y: 0 };
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative ${className}`}
      aria-hidden="true"
    >
      {inView && <Scene progressRef={progressRef} pointerRef={pointerRef} />}
    </div>
  );
}
