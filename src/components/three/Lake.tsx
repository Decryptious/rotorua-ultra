'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface LakeProps {
  position?: [number, number, number];
  scale?: number;
  color?: string;
  name?: string;
}

export default function Lake({
  position = [0, 0, 0],
  scale = 1,
  color = '#00A8E8',
  name = '',
}: LakeProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ripplesRef = useRef<THREE.Points>(null);

  const waterMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(color) },
        uOpacity: { value: 0.8 },
      },
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        varying float vWave;
        
        void main() {
          vUv = uv;
          
          vec3 pos = position;
          float wave = sin(pos.x * 3.0 + uTime) * cos(pos.z * 3.0 + uTime * 0.8) * 0.1;
          pos.y += wave;
          vWave = wave;
          
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        varying float vWave;
        
        void main() {
          vec3 color = uColor;
          
          float fresnel = pow(1.0 - abs(dot(vec3(0.0, 1.0, 0.0), vec3(0.0, 0.0, 1.0))), 2.0);
          color += fresnel * 0.2;
          
          float shimmer = sin(vUv.x * 20.0 + uTime * 2.0) * sin(vUv.y * 20.0 + uTime * 1.5);
          color += shimmer * 0.1;
          
          float depth = length(vUv - 0.5) * 2.0;
          color = mix(color * 1.2, color * 0.7, depth);
          
          gl_FragColor = vec4(color, uOpacity);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
    });
  }, [color]);

  const particleGeometry = useMemo(() => {
    const count = 50;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 0.8;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.random() * 0.2;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial;
      material.uniforms.uTime.value = state.clock.elapsedTime;
    }

    if (ripplesRef.current) {
      ripplesRef.current.rotation.y += 0.001;
    }
  });

  return (
    <group position={position} scale={scale}>
      <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1, 64, 64]} />
        <primitive object={waterMaterial} attach="material" />
      </mesh>

      <points ref={ripplesRef} geometry={particleGeometry}>
        <pointsMaterial
          size={0.02}
          color="#ffffff"
          transparent
          opacity={0.6}
          sizeAttenuation
        />
      </points>
    </group>
  );
}