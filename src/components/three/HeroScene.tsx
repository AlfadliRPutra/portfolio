import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Html, Line, MeshDistortMaterial, Points, PointMaterial } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

const SYMBOLS = [
  { char: '</>', color: '#a5b4fc', orbit: 3.0, y:  0.4, speed:  0.38 },
  { char: '{ }', color: '#22d3ee', orbit: 3.2, y: -0.6, speed: -0.28 },
  { char: '=>',  color: '#fbbf24', orbit: 3.4, y:  0.9, speed:  0.22 },
  { char: '( )', color: '#f472b6', orbit: 3.0, y: -1.1, speed: -0.32 },
  { char: '//',  color: '#c084fc', orbit: 3.5, y:  1.1, speed:  0.2  },
  { char: ';',   color: '#34d399', orbit: 3.3, y: -0.2, speed: -0.42 },
  { char: '&&',  color: '#fb923c', orbit: 3.2, y:  0.1, speed:  0.3  },
  { char: 'npm', color: '#ef4444', orbit: 3.6, y: -0.9, speed: -0.18 },
];

function Starfield({ theme }: { theme: 'dark' | 'light' }) {
  const positions = useMemo(() => {
    const n = 500;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const r = 7 + Math.random() * 9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);
  const ref = useRef<THREE.Points>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.02;
  });
  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color={theme === 'light' ? '#7c3aed' : '#a5b4fc'}
        size={0.03}
        sizeAttenuation
        depthWrite={false}
        opacity={theme === 'light' ? 0.45 : 0.75}
      />
    </Points>
  );
}

function NetworkGraph() {
  const group = useRef<THREE.Group>(null);

  const { nodes, edges } = useMemo(() => {
    const n = 12;
    const nodes = Array.from({ length: n }, () => new THREE.Vector3(
      (Math.random() - 0.5) * 5,
      (Math.random() - 0.5) * 5,
      (Math.random() - 0.5) * 5,
    ));
    const edges: [THREE.Vector3, THREE.Vector3][] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 3) edges.push([nodes[i], nodes[j]]);
      }
    }
    return { nodes, edges };
  }, []);

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.08;
      group.current.rotation.x += delta * 0.03;
    }
  });

  return (
    <group ref={group}>
      {edges.map(([a, b], i) => (
        <Line key={i} points={[a, b]} color="#8b5cf6" transparent opacity={0.25} lineWidth={1} />
      ))}
      {nodes.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.05, 10, 10]} />
          <meshBasicMaterial color={i % 3 === 0 ? '#22d3ee' : '#8b5cf6'} />
        </mesh>
      ))}
    </group>
  );
}

function Core() {
  const ref = useRef<THREE.Mesh>(null);
  const cage = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta * 0.14;
      ref.current.rotation.z += delta * 0.1;
    }
    if (cage.current) {
      cage.current.rotation.x += delta * 0.1;
      cage.current.rotation.y += delta * 0.14;
    }
  });
  return (
    <group>
      <mesh ref={cage}>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshBasicMaterial wireframe color="#8b5cf6" transparent opacity={0.55} />
      </mesh>
      <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.6}>
        <mesh ref={ref} scale={0.75}>
          <torusKnotGeometry args={[0.9, 0.28, 128, 20]} />
          <MeshDistortMaterial
            color="#5b21b6"
            emissive="#7c3aed"
            emissiveIntensity={0.9}
            metalness={0.85}
            roughness={0.18}
            distort={0.32}
            speed={2}
          />
        </mesh>
      </Float>
    </group>
  );
}

function OrbitSymbol({ data, phase }: { data: typeof SYMBOLS[number]; phase: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    const t = state.clock.getElapsedTime() * data.speed + phase;
    if (ref.current) {
      ref.current.position.x = Math.cos(t) * data.orbit;
      ref.current.position.z = Math.sin(t) * data.orbit;
      ref.current.position.y = data.y + Math.sin(t * 1.6) * 0.25;
    }
  });
  return (
    <group ref={ref}>
      <Html center distanceFactor={8} zIndexRange={[0, 0]} className="pointer-events-none select-none">
        <div
          className="font-mono font-bold text-2xl md:text-3xl whitespace-nowrap"
          style={{
            color: data.color,
            textShadow: `0 0 14px ${data.color}aa, 0 0 30px ${data.color}55`,
          }}
        >
          {data.char}
        </div>
      </Html>
    </group>
  );
}

function SymbolOrbits() {
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.25, 0.004, 8, 128]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.25} />
      </mesh>
      {SYMBOLS.map((s, i) => (
        <OrbitSymbol key={i} data={s} phase={(i / SYMBOLS.length) * Math.PI * 2} />
      ))}
    </group>
  );
}

function GridFloor({ theme }: { theme: 'dark' | 'light' }) {
  return (
    <group position={[0, -3.2, 0]}>
      <gridHelper
        args={[30, 30, theme === 'light' ? '#7c3aed' : '#4c1d95', theme === 'light' ? '#7c3aed' : '#312e81']}
      >
        <meshBasicMaterial transparent opacity={0.25} />
      </gridHelper>
    </group>
  );
}

function PauseWhenHidden() {
  const { gl, advance } = useThree();
  useEffect(() => {
    const onVis = () => {
      if (document.hidden) gl.setAnimationLoop(null);
      else advance(performance.now());
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [gl, advance]);
  return null;
}

export default function HeroScene() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'light'
      ? 'light'
      : 'dark'
  );
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const r = () => setReduced(mq.matches);
    mq.addEventListener?.('change', r);

    const onTheme = (e: Event) => {
      const t = (e as CustomEvent<{ theme: 'dark' | 'light' }>).detail?.theme;
      if (t) setTheme(t);
    };
    window.addEventListener('themechange', onTheme as EventListener);
    return () => {
      mq.removeEventListener?.('change', r);
      window.removeEventListener('themechange', onTheme as EventListener);
    };
  }, []);

  if (reduced) {
    return (
      <div className="absolute inset-0 grid place-items-center overflow-hidden">
        <div className="w-[60vw] h-[60vw] max-w-[520px] max-h-[520px] rounded-full bg-gradient-to-br from-brand-500/40 via-accent-cyan/20 to-accent-pink/30 blur-3xl"></div>
      </div>
    );
  }

  // Tablet tier: lower DPR
  const narrow = typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches;

  return (
    <Canvas
      dpr={narrow ? [1, 1.2] : [1, 1.6]}
      camera={{ position: [0, 0.7, 7.2], fov: narrow ? 55 : 48 }}
      gl={{ antialias: !narrow, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <PauseWhenHidden />
      <fog attach="fog" args={[theme === 'light' ? '#f7f6ff' : '#050514', 6, 22]} />

      <ambientLight intensity={theme === 'light' ? 0.8 : 0.35} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#8b5cf6" />
      <pointLight position={[-5, -3, -5]} intensity={0.9} color="#22d3ee" />
      <pointLight position={[0, 4, -4]} intensity={0.5} color="#ec4899" />

      <Suspense fallback={null}>
        <Starfield theme={theme} />
        <GridFloor theme={theme} />
        <NetworkGraph />
        <Core />
        <SymbolOrbits />
      </Suspense>
    </Canvas>
  );
}
