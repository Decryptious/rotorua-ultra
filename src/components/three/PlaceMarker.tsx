'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

interface PlaceMarkerProps {
  position: [number, number, number];
  name: string;
  isTrap: boolean;
  onClick?: () => void;
}

export default function PlaceMarker({ position, name, isTrap, onClick }: PlaceMarkerProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.2;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += 0.02;
    }
  });

  const color = isTrap ? '#E63946' : '#16C172';

  return (
    <group ref={groupRef} position={position} onClick={onClick}>
      <mesh position={[0, 0.5, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          roughness={0.2}
        />
      </mesh>

      <mesh ref={ringRef} position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.6, 0.05, 8, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.6} />
      </mesh>

      <pointLight position={[0, 0.5, 0]} color={color} intensity={1} distance={3} />

      <Html
        position={[0, 1.5, 0]}
        center
        style={{
          transition: 'all 0.3s',
          opacity: 1,
          pointerEvents: 'none',
        }}
      >
        <div
          className="px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap"
          style={{
            background: isTrap ? 'rgba(230, 57, 70, 0.9)' : 'rgba(22, 193, 114, 0.9)',
            color: 'white',
            backdropFilter: 'blur(10px)',
            border: `1px solid ${color}`,
          }}
        >
          {name}
        </div>
      </Html>
    </group>
  );
}