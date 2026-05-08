'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface GeyserProps {
  position: [number, number, number];
  delay?: number;
}

export default function Geyser({ position, delay = 0 }: GeyserProps) {
  const particlesRef = useRef<THREE.Points>(null);
  const timeRef = useRef(0);

  const { geometry, material } = useMemo(() => {
    const count = 200;
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const lifetimes = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 0.3;
      positions[i * 3 + 1] = Math.random() * 3;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
      
      velocities[i * 3] = (Math.random() - 0.5) * 0.02;
      velocities[i * 3 + 1] = 0.05 + Math.random() * 0.1;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
      
      lifetimes[i] = Math.random();
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));
    geo.setAttribute('lifetime', new THREE.BufferAttribute(lifetimes, 1));
    
    const mat = new THREE.PointsMaterial({
      size: 0.15,
      color: '#ffffff',
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    
    return { geometry: geo, material: mat };
  }, []);

  useFrame((state, delta) => {
    if (!particlesRef.current) return;
    
    timeRef.current += delta;
    const t = (timeRef.current + delay) % 4;
    const isErupting = t < 2;
    
    const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
    const velocities = particlesRef.current.geometry.attributes.velocity.array as Float32Array;
    const lifetimes = particlesRef.current.geometry.attributes.lifetime.array as Float32Array;
    
    for (let i = 0; i < positions.length / 3; i++) {
      if (isErupting) {
        positions[i * 3] += velocities[i * 3];
        positions[i * 3 + 1] += velocities[i * 3 + 1];
        positions[i * 3 + 2] += velocities[i * 3 + 2];
        
        lifetimes[i] -= delta * 0.5;
        
        if (lifetimes[i] <= 0 || positions[i * 3 + 1] > 4) {
          positions[i * 3] = (Math.random() - 0.5) * 0.3;
          positions[i * 3 + 1] = 0;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
          velocities[i * 3 + 1] = 0.05 + Math.random() * 0.1;
          lifetimes[i] = 1;
        }
      } else {
        positions[i * 3 + 1] = 0;
        lifetimes[i] = 1;
      }
    }
    
    particlesRef.current.geometry.attributes.position.needsUpdate = true;
    particlesRef.current.geometry.attributes.lifetime.needsUpdate = true;
    
    const mat = particlesRef.current.material as THREE.PointsMaterial;
    mat.opacity = isErupting ? 0.6 : 0.1;
  });

  return (
    <group position={position}>
      {/* Steam particles */}
      <points ref={particlesRef} geometry={geometry} material={material} />
      
      {/* Base glow */}
      <mesh position={[0, 0.1, 0]}>
        <circleGeometry args={[0.5, 32]} />
        <meshBasicMaterial 
          color="#FF6B35" 
          transparent 
          opacity={0.3} 
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}