import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function Waves() {
  const ref = useRef<THREE.Points>(null);
  const size = 60;
  const sep = 0.3;

  const positions = useMemo(() => {
    const arr = new Float32Array(size * size * 3);
    let i = 0;
    for (let x = 0; x < size; x++) {
      for (let z = 0; z < size; z++) {
        arr[i++] = (x - size / 2) * sep;
        arr[i++] = 0;
        arr[i++] = (z - size / 2) * sep;
      }
    }
    return arr;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (!ref.current) return;
    const pos = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    let i = 1;
    for (let x = 0; x < size; x++) {
      for (let z = 0; z < size; z++) {
        const nx = (x - size / 2) * sep;
        const nz = (z - size / 2) * sep;
        const dist = Math.sqrt(nx * nx + nz * nz);
        pos.array[i] = Math.sin(dist * 1.2 - t * 1.5) * 0.35;
        i += 3;
      }
    }
    pos.needsUpdate = true;
    ref.current.rotation.y = t * 0.05;
  });

  return (
    <points ref={ref} position={[0, -2.2, 0]} rotation={[-Math.PI / 3.5, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#8b5cf6"
        size={0.04}
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function BackgroundField() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 1.2, 5], fov: 55 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.5} />
      <Waves />
    </Canvas>
  );
}
