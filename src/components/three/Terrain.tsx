'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface TerrainProps {
  heightMap?: number[][];
  width?: number;
  depth?: number;
  segments?: number;
}

export default function Terrain({
  width = 100,
  depth = 100,
  segments = 128,
}: TerrainProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(width, depth, segments, segments);
    const positions = geo.attributes.position.array as Float32Array;

    for (let i = 0; i < positions.length; i += 3) {
      const x = positions[i];
      const y = positions[i + 1];

      const elevation = Math.sin(x * 0.05) * Math.cos(y * 0.05) * 5 +
        Math.sin(x * 0.1 + y * 0.1) * 2 +
        Math.random() * 0.5;

      positions[i + 2] = elevation;
    }

    geo.computeVertexNormals();
    geo.rotateX(-Math.PI / 2);

    return geo;
  }, [width, depth, segments]);

  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColorLow: { value: new THREE.Color('#1A1A2E') },
        uColorMid: { value: new THREE.Color('#2D2D4A') },
        uColorHigh: { value: new THREE.Color('#FF6B35') },
        uColorPeak: { value: new THREE.Color('#FF8F65') },
      },
      vertexShader: `
        varying float vElevation;
        varying vec2 vUv;
        
        void main() {
          vUv = uv;
          vElevation = position.y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColorLow;
        uniform vec3 uColorMid;
        uniform vec3 uColorHigh;
        uniform vec3 uColorPeak;
        
        varying float vElevation;
        varying vec2 vUv;
        
        void main() {
          float normalizedElevation = (vElevation + 10.0) / 20.0;
          
          vec3 color;
          if (normalizedElevation < 0.3) {
            color = mix(uColorLow, uColorMid, normalizedElevation / 0.3);
          } else if (normalizedElevation < 0.7) {
            color = mix(uColorMid, uColorHigh, (normalizedElevation - 0.3) / 0.4);
          } else {
            color = mix(uColorHigh, uColorPeak, (normalizedElevation - 0.7) / 0.3);
          }
          
          float glow = sin(vUv.x * 10.0 + uTime) * 0.5 + 0.5;
          glow *= sin(vUv.y * 10.0 + uTime * 0.5) * 0.5 + 0.5;
          color += glow * 0.02;
          
          gl_FragColor = vec4(color, 1.0);
        }
      `,
      side: THREE.DoubleSide,
    });
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial;
      material.uniforms.uTime.value = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry} material={shaderMaterial} position={[0, -5, 0]} />
  );
}