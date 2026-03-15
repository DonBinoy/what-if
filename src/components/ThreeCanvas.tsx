"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial, Float, Stars, Sparkles, PerspectiveCamera, Environment } from "@react-three/drei";
import * as THREE from "three";

function Nebula() {
  const points = useMemo(() => {
    const p = new Float32Array(2000 * 3);
    for (let i = 0; i < 2000; i++) {
      const r = 20 + Math.random() * 30;
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.random() * Math.PI;
      p[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      p[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      p[i * 3 + 2] = r * Math.cos(phi);
    }
    return p;
  }, []);

  const pointRef = useRef<THREE.Points>(null);
  useFrame((state) => {
    if (pointRef.current) {
      pointRef.current.rotation.y += 0.0005;
      pointRef.current.rotation.z += 0.0002;
    }
  });

  return (
    <points ref={pointRef}>
      <bufferGeometry>
        <bufferAttribute 
          attach="attributes-position" 
          args={[points, 3]} 
        />
      </bufferGeometry>
      <pointsMaterial size={0.15} color="#444444" transparent opacity={0.2} blending={THREE.AdditiveBlending} sizeAttenuation />
    </points>
  );
}

function Monolith() {
  const meshRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (!meshRef.current || !shellRef.current || !groupRef.current) return;
    const scrollPos = window.scrollY / (document.body.scrollHeight - window.innerHeight || 1);
    
    // Magnetic mouse interaction
    const targetX = (state.pointer.y * Math.PI) / 6;
    const targetY = (state.pointer.x * Math.PI) / 6;
    
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX + scrollPos * Math.PI, 0.03);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY + state.clock.getElapsedTime() * 0.1, 0.03);
    
    shellRef.current.rotation.y = -state.clock.getElapsedTime() * 0.15;
    
    const pulse = 1 + Math.sin(state.clock.getElapsedTime() * 0.5) * 0.02;
    const scale = (2.2 + Math.sin(scrollPos * Math.PI) * 0.4) * pulse;
    
    meshRef.current.scale.set(scale, scale, scale);
    shellRef.current.scale.set(scale * 1.15, scale * 1.15, scale * 1.15);
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.3}>
        <Sphere ref={meshRef} args={[1, 100, 200]}>
          <MeshDistortMaterial
            color="#020202"
            emissive="#111111"
            distort={0.4}
            speed={2}
            roughness={0}
            metalness={1}
            envMapIntensity={0.5}
          />
        </Sphere>
        <Sphere ref={shellRef} args={[1, 64, 64]}>
          <meshStandardMaterial
            color="#ffffff"
            wireframe
            transparent
            opacity={0.02}
            blending={THREE.AdditiveBlending}
          />
        </Sphere>
      </Float>
    </group>
  );
}

function TemporalLine() {
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  const glowRef = useRef<THREE.MeshStandardMaterial>(null);
  const particlesRef = useRef<THREE.Points>(null);
  
  const segments = 100;
  const points = useMemo(() => {
    const p = [];
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const x = -50 + t * 100;
      const y = Math.sin(t * Math.PI * 2) * 4;
      const z = Math.cos(t * Math.PI * 4) * 2 + 4; // Passing in front
      p.push(new THREE.Vector3(x, y, z));
    }
    return p;
  }, []);

  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);

  // Particle setup - Super High Fidelity Mist
  const particleCount = 10000;
  const { positions, speeds, offsets, tOffsets } = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const sp = new Float32Array(particleCount);
    const off = new Float32Array(particleCount);
    const tOff = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      sp[i] = 0.005 + Math.random() * 0.03; // Slower, more elegant flow
      off[i] = Math.random(); 
      // Ultra-tight jitter for a sharp "string" feel
      tOff[i * 3] = (Math.random() - 0.5) * 0.15;
      tOff[i * 3 + 1] = (Math.random() - 0.5) * 0.15;
      tOff[i * 3 + 2] = (Math.random() - 0.5) * 0.15;
    }
    return { positions: pos, speeds: sp, offsets: off, tOffsets: tOff };
  }, [particleCount]);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    
    if (glowRef.current) {
      glowRef.current.opacity = 0.5 + Math.sin(time * 3) * 0.2;
    }

    if (particlesRef.current) {
      const posAttr = particlesRef.current.geometry.attributes.position;
      const vec = new THREE.Vector3();
      for (let i = 0; i < particleCount; i++) {
        offsets[i] = (offsets[i] + speeds[i] * 0.2 * delta) % 1;
        curve.getPointAt(offsets[i], vec);
        
        posAttr.setXYZ(
          i,
          vec.x + tOffsets[i * 3],
          vec.y + tOffsets[i * 3 + 1],
          vec.z + tOffsets[i * 3 + 2]
        );
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* 1. The Core Glowing Beam (Ultra-Thin Needle) */}
      <mesh>
        <tubeGeometry args={[curve, 300, 0.012, 8, false]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={1} />
      </mesh>
      
      {/* 2. Primary Radiant Glow */}
      <mesh>
        <tubeGeometry args={[curve, 300, 0.08, 8, false]} />
        <meshBasicMaterial 
          ref={glowRef}
          color="#ffffff" 
          transparent 
          opacity={0.9} 
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* 3. Outer Aura Glow (Atmospheric) */}
      <mesh>
        <tubeGeometry args={[curve, 300, 0.4, 12, false]} />
        <meshBasicMaterial 
          color="#ffffff" 
          transparent 
          opacity={0.3} 
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* 4. Peripheral Halo (Soft Bloom) */}
      <mesh>
        <tubeGeometry args={[curve, 300, 0.9, 12, false]} />
        <meshBasicMaterial 
          color="#ffffff" 
          transparent 
          opacity={0.1} 
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* 5. Streaming Flow Particles (Ethereal Mist) */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.015}
          color="#ffffff"
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>

      {/* Progressive point light targeting the flow */}
      <pointLight 
        position={[0, 0, 4]} 
        intensity={80} 
        distance={40} 
        color="#ffffff" 
      />
    </group>
  );
}

function FloatingFragments() {
  const fragments = useMemo(() => {
    return Array.from({ length: 6 }).map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 20 - 15,
      ] as [number, number, number],
      scale: 0.5 + Math.random() * 1,
      speed: 0.2 + Math.random() * 0.5,
    }));
  }, []);

  return (
    <>
      {fragments.map((f, i) => (
        <Float key={i} speed={f.speed} rotationIntensity={2} floatIntensity={2} position={f.position}>
          <Sphere args={[1, 32, 32]} scale={f.scale}>
            <MeshDistortMaterial color="#050505" emissive="#080808" distort={0.3} speed={2} roughness={0} metalness={1} />
          </Sphere>
        </Float>
      ))}
    </>
  );
}

function Scene() {
  return (
    <>
      <color attach="background" args={["#000000"]} />
      <fog attach="fog" args={["#000000", 2, 50]} />
      
      <ambientLight intensity={0.1} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#ffffff" castShadow />
      <pointLight position={[-10, -10, -10]} intensity={1.5} color="#ffffff" />
      
      <Stars radius={100} depth={50} count={6000} factor={4} saturation={0} fade speed={1.2} />
      <Sparkles count={400} scale={15} size={1} speed={0.4} opacity={0.3} color="#ffffff" />
      
      <TemporalLine />
      <Nebula />
      <FloatingFragments />
      <Monolith />

      <Environment preset="night" />
    </>
  );
}

export default function ThreeCanvas() {
  return (
    <div className="fixed inset-0 z-0 bg-black">
      <Canvas shadows camera={{ position: [0, 0, 6], fov: 40 }} dpr={[1, 2]}>
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black pointer-events-none" />
    </div>
  );
}
