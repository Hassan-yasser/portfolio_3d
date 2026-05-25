import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import { useLoading } from "../../context/LoadingProvider";
import { setProgress } from "../Loading";

/**
 * Hero3D — a custom, abstract, premium WebGL scene used as the centerpiece of
 * the landing area. Replaces the original cloned character with a unique
 * brand identity for Hassan Alhossiny:
 *
 *  - A glowing wireframe icosahedron that breathes and rotates
 *  - A subtle particle field reacting to mouse / device orientation
 *  - Cinematic camera zoom-in when the loader completes (portal feel)
 *  - Electric blue accents
 */

const ACCENT = new THREE.Color("#3ec5ff");
const ACCENT_DEEP = new THREE.Color("#0a66ff");

function CoreGeometry({
  innerMatRef,
  wireMatRef,
  outerMatRef,
}: {
  innerMatRef: React.MutableRefObject<THREE.MeshStandardMaterial | null>;
  wireMatRef: React.MutableRefObject<THREE.MeshBasicMaterial | null>;
  outerMatRef: React.MutableRefObject<THREE.MeshBasicMaterial | null>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      target.current.x = y * 0.35;
      target.current.y = x * 0.6;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.1);

    current.current.x += (target.current.x - current.current.x) * 0.05;
    current.current.y += (target.current.y - current.current.y) * 0.05;

    groupRef.current.rotation.x =
      current.current.x + Math.sin(state.clock.elapsedTime * 0.3) * 0.05;
    groupRef.current.rotation.y +=
      dt * 0.18 + (current.current.y - groupRef.current.rotation.y) * 0.02;

    const breath = 1 + Math.sin(state.clock.elapsedTime * 0.9) * 0.025;
    groupRef.current.scale.setScalar(breath);

    if (wireRef.current) {
      wireRef.current.rotation.x -= dt * 0.05;
      wireRef.current.rotation.y -= dt * 0.04;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y += dt * 0.25;
    }
  });

  const innerGeo = useMemo(() => new THREE.IcosahedronGeometry(1.05, 1), []);
  const wireGeo = useMemo(() => new THREE.IcosahedronGeometry(1.45, 2), []);
  const outerGeo = useMemo(() => new THREE.IcosahedronGeometry(1.85, 3), []);

  return (
    <group ref={groupRef}>
      <mesh ref={innerRef} geometry={innerGeo}>
        <meshStandardMaterial
          ref={innerMatRef}
          color={ACCENT_DEEP}
          emissive={ACCENT}
          emissiveIntensity={0.7}
          metalness={0.4}
          roughness={0.35}
          transparent
          opacity={0}
        />
      </mesh>

      <mesh ref={wireRef} geometry={wireGeo}>
        <meshBasicMaterial
          ref={wireMatRef}
          color={ACCENT}
          wireframe
          transparent
          opacity={0}
        />
      </mesh>

      <mesh geometry={outerGeo}>
        <meshBasicMaterial
          ref={outerMatRef}
          color={ACCENT}
          wireframe
          transparent
          opacity={0}
        />
      </mesh>
    </group>
  );
}

function Particles({
  count = 600,
  matRef,
}: {
  count?: number;
  matRef: React.MutableRefObject<THREE.PointsMaterial | null>;
}) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 7;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      positions[i * 3 + 0] = r * Math.sin(p) * Math.cos(t);
      positions[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
      positions[i * 3 + 2] = r * Math.cos(p);
    }
    return positions;
  }, [count]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.04;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        ref={matRef}
        size={0.025}
        color={ACCENT}
        transparent
        opacity={0}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/**
 * Watches the loading state and drives the cinematic zoom-in:
 *  - Camera starts very far back (z=22)
 *  - When loading completes, animates to z=5.2 with a soft easing
 *  - Materials fade in from 0 → final opacity
 */
function CinematicEntry({
  innerMatRef,
  wireMatRef,
  outerMatRef,
  particleMatRef,
}: {
  innerMatRef: React.MutableRefObject<THREE.MeshStandardMaterial | null>;
  wireMatRef: React.MutableRefObject<THREE.MeshBasicMaterial | null>;
  outerMatRef: React.MutableRefObject<THREE.MeshBasicMaterial | null>;
  particleMatRef: React.MutableRefObject<THREE.PointsMaterial | null>;
}) {
  const { camera } = useThree();
  const playedRef = useRef(false);

  // Force initial camera distance to "far" before first paint
  useEffect(() => {
    camera.position.set(0, 0, 22);
    camera.updateProjectionMatrix();
  }, [camera]);

  useEffect(() => {
    const play = () => {
      if (playedRef.current) return;
      playedRef.current = true;

      // Camera zoom-in (portal entry)
      gsap.to(camera.position, {
        z: 5.2,
        duration: 2.4,
        ease: "power3.inOut",
        onUpdate: () => camera.updateProjectionMatrix(),
      });

      // Materialise the core
      if (innerMatRef.current) {
        gsap.to(innerMatRef.current, {
          opacity: 1,
          duration: 1.8,
          delay: 0.3,
          ease: "power2.out",
        });
      }
      if (wireMatRef.current) {
        gsap.to(wireMatRef.current, {
          opacity: 0.55,
          duration: 2,
          delay: 0.15,
          ease: "power2.out",
        });
      }
      if (outerMatRef.current) {
        gsap.to(outerMatRef.current, {
          opacity: 0.12,
          duration: 2.2,
          delay: 0.1,
          ease: "power2.out",
        });
      }
      if (particleMatRef.current) {
        gsap.to(particleMatRef.current, {
          opacity: 0.85,
          duration: 2.5,
          delay: 0.25,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("hassan:enter", play);
    return () => window.removeEventListener("hassan:enter", play);
  }, [camera, innerMatRef, wireMatRef, outerMatRef, particleMatRef]);

  return null;
}

function LoadingBridge() {
  // Drives the legacy loader's progress and hands off cleanly.
  const { setLoading } = useLoading();
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    const progress = setProgress((value) => setLoading(value));
    const t = setTimeout(() => {
      progress.loaded();
    }, 1100);
    return () => clearTimeout(t);
  }, [setLoading]);

  return null;
}

const Scene = () => {
  const innerMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const wireMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const outerMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const particleMatRef = useRef<THREE.PointsMaterial | null>(null);

  return (
    <div className="character-container">
      <div className="character-model">
        <div className="character-rim" />
        <Canvas
          dpr={[1, 2]}
          gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
          camera={{ position: [0, 0, 22], fov: 50, near: 0.1, far: 100 }}
        >
          <ambientLight intensity={0.6} />
          <pointLight position={[3, 3, 4]} intensity={3} color="#3ec5ff" />
          <pointLight position={[-4, -2, -2]} intensity={2} color="#0a66ff" />
          <Suspense fallback={null}>
            <CoreGeometry
              innerMatRef={innerMatRef}
              wireMatRef={wireMatRef}
              outerMatRef={outerMatRef}
            />
            <Particles matRef={particleMatRef} />
          </Suspense>
          <CinematicEntry
            innerMatRef={innerMatRef}
            wireMatRef={wireMatRef}
            outerMatRef={outerMatRef}
            particleMatRef={particleMatRef}
          />
          <LoadingBridge />
        </Canvas>
      </div>
    </div>
  );
};

export default Scene;
