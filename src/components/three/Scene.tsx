'use client';

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Stars, Float } from '@react-three/drei';
import Terrain from './Terrain';
import Lake from './Lake';
import PlaceMarker from './PlaceMarker';

interface SceneProps {
  onPlaceSelect?: (slug: string) => void;
  places?: { name: string; slug: string; lat: number; lng: number; isTrap: boolean }[];
}

function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color="#FF6B35" wireframe />
    </mesh>
  );
}

export default function Scene({ onPlaceSelect, places = [] }: SceneProps) {
  return (
    <Canvas
      camera={{ position: [30, 20, 30], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      className="w-full h-full"
    >
      <Suspense fallback={<LoadingFallback />}>
        <color attach="background" args={['#0a0a0a']} />
        <fog attach="fog" args={['#0a0a0a', 30, 80]} />

        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 10, 5]} intensity={0.5} color="#FF6B35" />
        <pointLight position={[0, 5, 0]} intensity={0.5} color="#00A8E8" />

        <Stars
          radius={100}
          depth={50}
          count={2000}
          factor={4}
          saturation={0}
          fade
          speed={0.5}
        />

        <Terrain width={60} depth={60} segments={64} />

        <group position={[0, 0, 0]}>
          <Float speed={2} rotationIntensity={0.1} floatIntensity={0.3}>
            <Lake position={[-8, -4.5, -5]} scale={3} color="#00A8E8" name="Lake Rotorua" />
          </Float>
          <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.2}>
            <Lake position={[5, -4.5, 8]} scale={2} color="#16C172" name="Lake Tikitapu" />
          </Float>
          <Float speed={2.5} rotationIntensity={0.1} floatIntensity={0.4}>
            <Lake position={[12, -4.5, -8]} scale={2.5} color="#00A8E8" name="Lake Tarawera" />
          </Float>
        </group>

        {places.map((place, index) => (
          <PlaceMarker
            key={place.slug}
            position={[
              (place.lng - 176.25) * 10,
              0,
              (place.lat - 38.13) * 10,
            ]}
            name={place.name}
            isTrap={place.isTrap}
            onClick={() => onPlaceSelect?.(place.slug)}
          />
        ))}

        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={10}
          maxDistance={60}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.5}
          autoRotate
          autoRotateSpeed={0.3}
        />

        <Environment preset="night" />
      </Suspense>
    </Canvas>
  );
}