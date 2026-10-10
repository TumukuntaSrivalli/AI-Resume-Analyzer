import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, MeshDistortMaterial, Sphere, Ring } from '@react-three/drei';
import * as THREE from 'three';

// ── Ambient background particle cloud ──────────────────────────────────────
const AmbientParticles = () => {
  const ref = useRef<THREE.Points>(null);
  const count = 4000;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color('#4f46e5');
    const c2 = new THREE.Color('#06b6d4');
    const c3 = new THREE.Color('#ec4899');
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
      const r = Math.random();
      const c = r < 0.5 ? c1.clone().lerp(c2, r * 2) : c2.clone().lerp(c3, (r - 0.5) * 2);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, []);

  useFrame((s) => {
    if (ref.current) ref.current.rotation.y = s.clock.elapsedTime * 0.02;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.025} vertexColors transparent opacity={0.6} sizeAttenuation blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
};

// ── Laptop screen glow ──────────────────────────────────────────────────────
const LaptopScreen = () => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (ref.current) {
      const mat = ref.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.6 + Math.sin(s.clock.elapsedTime * 1.5) * 0.2;
    }
  });
  return (
    <mesh ref={ref} position={[0, 0.01, -0.03]} rotation={[0, 0, 0]}>
      <planeGeometry args={[1.7, 1.05]} />
      <meshStandardMaterial
        color="#0a0a18"
        emissive="#4f46e5"
        emissiveIntensity={0.6}
        roughness={0.1}
        metalness={0.2}
      />
    </mesh>
  );
};

// ── Laptop model built with primitives ─────────────────────────────────────
const LaptopModel = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((s) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(s.clock.elapsedTime * 0.3) * 0.25;
    groupRef.current.position.y = Math.sin(s.clock.elapsedTime * 0.5) * 0.12;
  });

  const bodyMat = { color: '#1a1a2e', roughness: 0.3, metalness: 0.8 };
  const screenMat = { color: '#0f0f1a', roughness: 0.2, metalness: 0.5 };
  const rimMat = { color: '#4f46e5', roughness: 0.1, metalness: 1, emissive: '#4f46e5', emissiveIntensity: 0.3 };

  return (
    <group ref={groupRef} position={[0, -0.3, 0]} scale={1.1}>
      {/* Base / keyboard */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.4, 0.08, 1.6]} />
        <meshStandardMaterial {...bodyMat} />
      </mesh>
      {/* Keyboard area cutout highlight */}
      <mesh position={[0, 0.045, 0.05]}>
        <boxGeometry args={[2.0, 0.01, 1.2]} />
        <meshStandardMaterial color="#111124" roughness={0.8} metalness={0.1} />
      </mesh>
      {/* Touchpad */}
      <mesh position={[0, 0.046, 0.5]}>
        <boxGeometry args={[0.55, 0.008, 0.35]} />
        <meshStandardMaterial color="#16162a" roughness={0.4} metalness={0.3} />
      </mesh>
      {/* Screen hinge */}
      <mesh position={[0, 0.12, -0.76]} rotation={[0.22, 0, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 2.2, 16]} rotation={[0, 0, Math.PI / 2]} />
        <meshStandardMaterial {...rimMat} />
      </mesh>
      {/* Screen lid (tilted back ~110°) */}
      <group position={[0, 0.04, -0.8]} rotation={[-1.22, 0, 0]}>
        <mesh position={[0, 0.65, 0]}>
          <boxGeometry args={[2.4, 1.5, 0.07]} />
          <meshStandardMaterial {...screenMat} />
        </mesh>
        {/* Screen bezel */}
        <mesh position={[0, 0.65, 0.038]}>
          <boxGeometry args={[2.3, 1.38, 0.01]} />
          <meshStandardMaterial color="#0a0a18" roughness={0.1} metalness={0.2} />
        </mesh>
        {/* Screen display */}
        <mesh position={[0, 0.65, 0.042]}>
          <planeGeometry args={[2.0, 1.18]} />
          <meshStandardMaterial
            color="#050510"
            emissive="#4f46e5"
            emissiveIntensity={0.55}
            roughness={0.05}
          />
        </mesh>
        {/* Screen content lines */}
        {[0.2, 0.08, -0.05, -0.18, -0.3].map((y, i) => (
          <mesh key={i} position={[-0.3 + i * 0.05, 0.65 + y, 0.045]}>
            <planeGeometry args={[0.6 + Math.random() * 0.6, 0.04]} />
            <meshStandardMaterial
              color={i % 3 === 0 ? '#6366f1' : i % 3 === 1 ? '#06b6d4' : '#10b981'}
              emissive={i % 3 === 0 ? '#6366f1' : i % 3 === 1 ? '#06b6d4' : '#10b981'}
              emissiveIntensity={0.8}
            />
          </mesh>
        ))}
        {/* Camera dot */}
        <mesh position={[0, 1.28, 0.042]}>
          <circleGeometry args={[0.025, 16]} />
          <meshStandardMaterial color="#1a1a2e" emissive="#06b6d4" emissiveIntensity={0.5} />
        </mesh>
        {/* Screen rim glow */}
        <mesh position={[0, 0.65, 0.035]}>
          <boxGeometry args={[2.32, 1.4, 0.01]} />
          <meshStandardMaterial color="#4f46e5" emissive="#4f46e5" emissiveIntensity={0.15} transparent opacity={0.3} />
        </mesh>
      </group>
    </group>
  );
};

// ── Floating data orbs around the laptop ───────────────────────────────────
const FloatingOrb = ({ position, color, speed, distort }: any) => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (!ref.current) return;
    ref.current.position.y = position[1] + Math.sin(s.clock.elapsedTime * speed) * 0.15;
    ref.current.rotation.x = s.clock.elapsedTime * 0.4;
    ref.current.rotation.z = s.clock.elapsedTime * 0.3;
  });
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={0.5}>
      <Sphere ref={ref} args={[0.14, 32, 32]} position={position}>
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          distort={distort}
          speed={3}
          roughness={0.1}
          metalness={0.8}
          transparent
          opacity={0.85}
        />
      </Sphere>
    </Float>
  );
};

// ── Glowing orbit ring ──────────────────────────────────────────────────────
const OrbitRing = ({ radius, color, speed, tilt }: any) => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (ref.current) ref.current.rotation.z = s.clock.elapsedTime * speed;
  });
  return (
    <Ring ref={ref} args={[radius, radius + 0.015, 128]} rotation={[tilt, 0, 0]}>
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} transparent opacity={0.5} side={THREE.DoubleSide} />
    </Ring>
  );
};

// ── Data stream particles flowing toward the screen ─────────────────────────
const DataStream = () => {
  const ref = useRef<THREE.Points>(null);
  const count = 200;
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 3;
      p[i * 3 + 1] = (Math.random() - 0.5) * 3;
      p[i * 3 + 2] = Math.random() * 2 - 1;
    }
    return p;
  }, []);

  useFrame((s) => {
    if (!ref.current) return;
    const p = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < count; i++) {
      let z = p.getZ(i);
      z -= 0.02;
      if (z < -1) z = 1;
      p.setZ(i, z);
    }
    p.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#06b6d4" transparent opacity={0.7} blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
};

// ── Main ParticleHero export ────────────────────────────────────────────────
const ParticleHero = () => {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'auto', overflow: 'hidden' }}>
      <Canvas
        camera={{ position: [0, 1.5, 6], fov: 45 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
      >
        <color attach="background" args={['#050508']} />

        {/* Lights */}
        <ambientLight intensity={0.3} />
        <pointLight position={[3, 4, 3]} intensity={2} color="#4f46e5" />
        <pointLight position={[-4, -2, 2]} intensity={1.5} color="#06b6d4" />
        <pointLight position={[0, 2, -3]} intensity={1} color="#ec4899" />
        <spotLight position={[0, 6, 2]} intensity={3} color="#ffffff" angle={0.4} penumbra={0.8} castShadow={false} />

        {/* Background particles */}
        <AmbientParticles />

        {/* Laptop */}
        <LaptopModel />

        {/* Data stream */}
        <DataStream />

        {/* Floating orbs */}
        <FloatingOrb position={[-2.5, 0.5, 0]} color="#4f46e5" speed={1.2} distort={0.4} />
        <FloatingOrb position={[2.6, 0.2, 0.5]} color="#06b6d4" speed={0.9} distort={0.5} />
        <FloatingOrb position={[-2.0, -0.8, 1]} color="#ec4899" speed={1.5} distort={0.3} />
        <FloatingOrb position={[2.2, -0.6, -0.5]} color="#f59e0b" speed={1.1} distort={0.45} />
        <FloatingOrb position={[0.5, 1.8, 1]} color="#10b981" speed={0.8} distort={0.35} />

        {/* Orbit rings */}
        <OrbitRing radius={2.0} color="#4f46e5" speed={0.4} tilt={Math.PI / 4} />
        <OrbitRing radius={2.8} color="#06b6d4" speed={-0.3} tilt={Math.PI / 3} />
        <OrbitRing radius={3.4} color="#ec4899" speed={0.25} tilt={Math.PI / 5} />

        {/* Controls */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.05}
          autoRotate
          autoRotateSpeed={0.6}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.8}
        />
      </Canvas>
    </div>
  );
};

export default ParticleHero;


