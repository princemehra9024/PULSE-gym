import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const ParticleField = () => {
  const meshRef = useRef<THREE.Points>(null);
  const count = 600;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const red = new THREE.Color("hsl(346, 77%, 50%)");
    const dim = new THREE.Color("hsl(346, 40%, 20%)");

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * 10;
      pos[i3 + 1] = (Math.random() - 0.5) * 10;
      pos[i3 + 2] = (Math.random() - 0.5) * 8;
      const c = Math.random() > 0.7 ? red : dim;
      col[i3] = c.r;
      col[i3 + 1] = c.g;
      col[i3 + 2] = c.b;
    }
    return [pos, col];
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.03) * 0.1;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} vertexColors transparent opacity={0.8} sizeAttenuation />
    </points>
  );
};

const FloatingRing = () => {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.3;
    ref.current.rotation.z = state.clock.elapsedTime * 0.2;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
  });

  return (
    <mesh ref={ref}>
      <torusGeometry args={[2, 0.02, 16, 100]} />
      <meshBasicMaterial color="hsl(346, 77%, 50%)" transparent opacity={0.4} />
    </mesh>
  );
};

const FloatingRing2 = () => {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.25;
    ref.current.rotation.x = state.clock.elapsedTime * 0.15 + 1;
    ref.current.position.y = Math.cos(state.clock.elapsedTime * 0.4) * 0.2;
  });

  return (
    <mesh ref={ref}>
      <torusGeometry args={[2.8, 0.015, 16, 100]} />
      <meshBasicMaterial color="hsl(346, 60%, 35%)" transparent opacity={0.25} />
    </mesh>
  );
};

const HeroScene3D = () => {
  return (
    <div className="absolute inset-0 z-[1] opacity-60 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 1.5]}>
        <ParticleField />
        <FloatingRing />
        <FloatingRing2 />
      </Canvas>
    </div>
  );
};

export default HeroScene3D;
