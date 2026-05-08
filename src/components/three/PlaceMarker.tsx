'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

interface PlaceMarkerProps {
  position: [number, number, number];
  name: string;
  isTrap: boolean;
  category?: string;
  onClick?: () => void;
  onPointerOver?: () => void;
  onPointerOut?: () => void;
  isHovered?: boolean;
}

export default function PlaceMarker({
  position,
  name,
  isTrap,
  category,
  onClick,
  onPointerOver,
  onPointerOut,
  isHovered,
}: PlaceMarkerProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const [showPopup, setShowPopup] = useState(false);

  const color = isTrap ? '#E63946' : category === 'geothermal' ? '#FF6B35' : '#16C172';

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.15;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += 0.015;
    }
  });

  const handlePointerOver = () => {
    setShowPopup(true);
    onPointerOver?.();
  };

  const handlePointerOut = () => {
    setShowPopup(false);
    onPointerOut?.();
  };

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={onClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {/* Main sphere */}
      <mesh position={[0, 0.5, 0]} scale={isHovered ? 1.2 : 1}>
        <sphereGeometry args={[0.35, 24, 24]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isHovered ? 1 : 0.6}
          roughness={0.2}
          metalness={0.3}
        />
      </mesh>

      {/* Animated ring */}
      <mesh ref={ringRef} position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.7, 0.06, 8, 48]} />
        <meshBasicMaterial 
          color={color} 
          transparent 
          opacity={isHovered ? 0.9 : 0.5} 
        />
      </mesh>

      {/* Second ring */}
      <mesh position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1, 0.04, 8, 48]} />
        <meshBasicMaterial 
          color={color} 
          transparent 
          opacity={0.2} 
        />
      </mesh>

      {/* Point light for glow effect */}
      <pointLight 
        position={[0, 0.5, 0]} 
        color={color} 
        intensity={isHovered ? 2 : 1} 
        distance={4} 
      />

      {/* Popup with HTML */}
      <Html
        position={[0, 2, 0]}
        center
        style={{
          transition: 'all 0.3s ease',
          opacity: showPopup || isHovered ? 1 : 0,
          transform: `scale(${showPopup || isHovered ? 1 : 0.8})`,
          pointerEvents: 'none',
        }}
      >
        <div
          className="px-4 py-3 rounded-xl text-sm font-medium whitespace-nowrap shadow-2xl"
          style={{
            background: isTrap 
              ? 'linear-gradient(135deg, rgba(230, 57, 70, 0.95), rgba(180, 30, 50, 0.95))'
              : 'linear-gradient(135deg, rgba(22, 193, 114, 0.95), rgba(15, 140, 80, 0.95))',
            color: 'white',
            backdropFilter: 'blur(20px)',
            border: `1px solid ${color}`,
            boxShadow: `0 10px 40px ${color}40`,
          }}
        >
          <div className="flex items-center gap-2">
            <span className="font-bold">{name}</span>
            <span className="text-xs opacity-70">
              {isTrap ? '⚠️ Tourist Trap' : '✅ Worth Visiting'}
            </span>
          </div>
          {category && (
            <div className="text-xs opacity-70 mt-1 capitalize">
              {category} • Click for details
            </div>
          )}
        </div>
      </Html>
    </group>
  );
}