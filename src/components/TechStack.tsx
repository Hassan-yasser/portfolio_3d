import * as THREE from "three";
import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  BallCollider,
  Physics,
  RigidBody,
  RapierRigidBody,
} from "@react-three/rapier";
import { stackList } from "../data/content";
import "./styles/TechStack.css";

const ACCENT = "#3ec5ff";
const ACCENT_DEEP = "#0a66ff";

/**
 * Build a circular, premium label texture for each tech in the stack.
 * Avoids needing real logo image files — keeps the bundle tiny.
 */
function buildLabelTexture(label: string) {
  const SIZE = 512;
  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();

  // Background gradient
  const g = ctx.createRadialGradient(SIZE / 2, SIZE / 2, 80, SIZE / 2, SIZE / 2, SIZE / 2);
  g.addColorStop(0, "#0d1320");
  g.addColorStop(1, "#03060d");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SIZE, SIZE);

  // Outer accent ring
  ctx.strokeStyle = ACCENT;
  ctx.globalAlpha = 0.85;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2 - 18, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Glow halo
  const glow = ctx.createRadialGradient(SIZE / 2, SIZE / 2, 100, SIZE / 2, SIZE / 2, 240);
  glow.addColorStop(0, "rgba(62,197,255,0.0)");
  glow.addColorStop(0.85, "rgba(62,197,255,0.18)");
  glow.addColorStop(1, "rgba(62,197,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, SIZE, SIZE);

  // Label
  ctx.fillStyle = "#ffffff";
  ctx.font = `600 ${label.length > 8 ? 64 : 78}px "Space Grotesk", "Inter", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, SIZE / 2, SIZE / 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  return tex;
}

const sphereGeometry = new THREE.SphereGeometry(1, 32, 32);

type SphereProps = {
  vec?: THREE.Vector3;
  scale: number;
  r?: typeof THREE.MathUtils.randFloatSpread;
  material: THREE.MeshPhysicalMaterial;
  isActive: boolean;
};

function SphereGeo({
  vec = new THREE.Vector3(),
  scale,
  r = THREE.MathUtils.randFloatSpread,
  material,
  isActive,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);

  useFrame((_state, delta) => {
    if (!isActive) return;
    delta = Math.min(0.1, delta);
    const impulse = vec
      .copy(api.current!.translation())
      .normalize()
      .multiply(
        new THREE.Vector3(
          -50 * delta * scale,
          -150 * delta * scale,
          -50 * delta * scale
        )
      );
    api.current?.applyImpulse(impulse, true);
  });

  return (
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.15}
      friction={0.2}
      position={[r(20), r(20) - 25, r(20) - 10]}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <mesh castShadow receiveShadow scale={scale} geometry={sphereGeometry} material={material} />
    </RigidBody>
  );
}

function Pointer({ vec = new THREE.Vector3(), isActive }: { vec?: THREE.Vector3; isActive: boolean }) {
  const ref = useRef<RapierRigidBody>(null);

  useFrame(({ pointer, viewport }) => {
    if (!isActive) return;
    const targetVec = vec.lerp(
      new THREE.Vector3((pointer.x * viewport.width) / 2, (pointer.y * viewport.height) / 2, 0),
      0.2
    );
    ref.current?.setNextKinematicTranslation(targetVec);
  });

  return (
    <RigidBody position={[100, 100, 100]} type="kinematicPosition" colliders={false} ref={ref}>
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

const TechStack = () => {
  const [isActive, setIsActive] = useState(false);
  const [materials, setMaterials] = useState<THREE.MeshPhysicalMaterial[]>([]);

  useEffect(() => {
    const mats = stackList.map((label) => {
      const tex = buildLabelTexture(label);
      return new THREE.MeshPhysicalMaterial({
        map: tex,
        emissive: ACCENT,
        emissiveIntensity: 0.25,
        metalness: 0.4,
        roughness: 0.45,
        clearcoat: 0.3,
      });
    });
    setMaterials(mats);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const work = document.getElementById("work");
      if (!work) return;
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const threshold = work.getBoundingClientRect().top;
      setIsActive(scrollY > threshold);
    };
    document.querySelectorAll(".header a").forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      element.addEventListener("click", () => {
        const interval = setInterval(() => handleScroll(), 10);
        setTimeout(() => clearInterval(interval), 1000);
      });
    });
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const spheres = [...Array(28)].map(() => ({
    scale: [0.7, 1, 0.8, 1.1, 0.95][Math.floor(Math.random() * 5)],
  }));

  if (materials.length === 0) return <div className="techstack" />;

  return (
    <section className="techstack" id="techstack">
      <div className="techstack-head">
        <span className="eyebrow">Toolkit</span>
        <h2 className="techstack-title">
          My <span className="accent">Tech Stack</span>
        </h2>
      </div>

      <Canvas
        shadows
        gl={{ alpha: true, stencil: false, depth: false, antialias: false }}
        camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
        onCreated={(state) => (state.gl.toneMappingExposure = 1.2)}
        className="tech-canvas"
      >
        <ambientLight intensity={0.8} />
        <spotLight
          position={[20, 20, 25]}
          penumbra={1}
          angle={0.25}
          color={ACCENT}
          castShadow
          shadow-mapSize={[512, 512]}
        />
        <directionalLight position={[0, 5, -4]} intensity={1.4} color={ACCENT_DEEP} />
        <Physics gravity={[0, 0, 0]}>
          <Pointer isActive={isActive} />
          {spheres.map((props, i) => (
            <SphereGeo
              key={i}
              {...props}
              material={materials[i % materials.length]}
              isActive={isActive}
            />
          ))}
        </Physics>
      </Canvas>
    </section>
  );
};

export default TechStack;
