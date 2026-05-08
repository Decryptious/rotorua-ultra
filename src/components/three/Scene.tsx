'use client';

import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Stars, Float, Html, useProgress } from '@react-three/drei';
import Terrain from './Terrain';
import Lake from './Lake';
import PlaceMarker from './PlaceMarker';
import Geyser from './Geyser';

interface Place {
  name: string;
  slug: string;
  lat: number;
  lng: number;
  isTrap: boolean;
  category?: string;
}

interface SceneProps {
  onPlaceSelect?: (slug: string) => void;
  places?: Place[];
}

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="text-white text-center">
        <div className="w-8 h-8 border-2 border-[#FF6B35] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
        <span className="text-sm text-white/60">{progress.toFixed(0)}% loaded</span>
      </div>
    </Html>
  );
}

export default function Scene({ onPlaceSelect, places = [] }: SceneProps) {
  const [hoveredPlace, setHoveredPlace] = useState<Place | null>(null);

  const geothermalPlaces = places.filter(p => p.category === 'geothermal');

  return (
    <Canvas
      camera={{ position: [40, 25, 40], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
      className="w-full h-full"
    >
      <Suspense fallback={<Loader />}>
        <color attach="background" args={['#0a0a0a']} />
        <fog attach="fog" args={['#0a0a0a', 40, 100]} />

        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight 
          position={[20, 30, 10]} 
          intensity={0.8} 
          color="#FF6B35"
          castShadow
        />
        <pointLight position={[0, 10, 0]} intensity={0.6} color="#00A8E8" />
        
        {/* Stars */}
        <Stars
          radius={150}
          depth={50}
          count={3000}
          factor={4}
          saturation={0}
          fade
          speed={0.3}
        />

        {/* Terrain */}
        <Terrain width={80} depth={80} segments={64} />

        {/* Lakes with better positioning */}
        <group position={[0, 0, 0]}>
          <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.2}>
            <Lake 
              position={[-12, -4.8, -8]} 
              scale={4.5} 
              color="#00A8E8" 
              name="Lake Rotorua" 
            />
          </Float>
          <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.15}>
            <Lake 
              position={[8, -4.8, 12]} 
              scale={2.5} 
              color="#16C172" 
              name="Lake Tikitapu" 
            />
          </Float>
          <Float speed={1.8} rotationIntensity={0.05} floatIntensity={0.25}>
            <Lake 
              position={[18, -4.8, -12]} 
              scale={3.5} 
              color="#00A8E8" 
              name="Lake Tarawera" 
            />
          </Float>
          <Float speed={1.0} rotationIntensity={0.05} floatIntensity={0.1}>
            <Lake 
              position={[-5, -4.8, 18]} 
              scale={2} 
              color="#00A8E8" 
              name="Lake Rotoiti" 
            />
          </Float>
        </group>

        {/* Geysers at geothermal locations */}
        {geothermalPlaces.map((place, index) => (
          <Geyser
            key={`geyser-${place.slug}`}
            position={[
              (place.lng - 176.25) * 12,
              -4,
              (place.lat - 38.13) * 12,
            ]}
            delay={index * 2}
          />
        ))}

        {/* Place markers with hover popups */}
        {places.map((place, index) => (
          <PlaceMarker
            key={place.slug}
            position={[
              (place.lng - 176.25) * 12,
              0,
              (place.lat - 38.13) * 12,
            ]}
            name={place.name}
            isTrap={place.isTrap}
            category={place.category}
            onClick={() => onPlaceSelect?.(place.slug)}
            onPointerOver={() => setHoveredPlace(place)}
            onPointerOut={() => setHoveredPlace(null)}
            isHovered={hoveredPlace?.slug === place.slug}
          />
        ))}

        {/* Controls */}
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={15}
          maxDistance={80}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.3}
          autoRotate={!hoveredPlace}
          autoRotateSpeed={0.2}
        />

        <Environment preset="night" />
      </Suspense>
    </Canvas>
  );
}