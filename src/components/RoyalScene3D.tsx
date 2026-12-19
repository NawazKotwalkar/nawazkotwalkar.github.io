import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface SceneProps {
  scrollProgress: React.MutableRefObject<number>;
}

function RoyalSculpture({ scrollProgress }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    // Clamp delta so switching browser tabs never causes a massive rotation jump
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const scroll = scrollProgress.current;
    const { x: mx, y: my } = state.pointer;

    if (groupRef.current) {
      // Gently drift position & rotation based on scroll depth and mouse
      const targetX = 1.85 - scroll * 2.4 + mx * 0.25;
      const targetY = 0.15 - scroll * 0.5 + my * 0.2;
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, dt * 2.2);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, dt * 2.2);

      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        t * 0.18 + scroll * Math.PI * 1.4 + mx * 0.35,
        dt * 3
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.22 + scroll * 0.6 - my * 0.25,
        dt * 3
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.y -= dt * 0.22;
      coreRef.current.rotation.z += dt * 0.12;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += dt * 0.24;
    if (ring2Ref.current) ring2Ref.current.rotation.x -= dt * 0.19;
    if (ring3Ref.current) ring3Ref.current.rotation.y += dt * 0.15;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.45}>
      <group ref={groupRef} position={[1.85, 0.15, 0]} scale={1.08}>
        {/* Frosted Champagne Glass Polyhedron */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.18, 1]} />
          <meshPhysicalMaterial
            color="#f7efe2"
            roughness={0.14}
            metalness={0.08}
            transmission={0.78}
            thickness={1.4}
            ior={1.45}
            clearcoat={1}
            clearcoatRoughness={0.1}
            transparent
            opacity={0.92}
          />
        </mesh>

        {/* Outer Brushed Copper Wireframe Cage */}
        <mesh scale={1.24}>
          <icosahedronGeometry args={[1.18, 1]} />
          <meshStandardMaterial
            color="#9e5b3b"
            wireframe
            roughness={0.35}
            metalness={0.85}
            transparent
            opacity={0.42}
          />
        </mesh>

        {/* Inner Warm Bronze Core */}
        <mesh scale={0.54}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#b8864d"
            roughness={0.22}
            metalness={0.92}
            emissive="#8a4f2d"
            emissiveIntensity={0.25}
          />
        </mesh>

        {/* Orbital Bronze Rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.3, 0]}>
          <torusGeometry args={[1.85, 0.016, 16, 120]} />
          <meshStandardMaterial color="#9e5b3b" metalness={0.88} roughness={0.25} />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0.8, 0.4]}>
          <torusGeometry args={[2.15, 0.012, 16, 120]} />
          <meshStandardMaterial color="#b8864d" metalness={0.85} roughness={0.3} />
        </mesh>

        <mesh ref={ring3Ref} rotation={[Math.PI / 2.2, -0.5, 0]}>
          <torusGeometry args={[2.45, 0.008, 16, 120]} />
          <meshStandardMaterial color="#6e442c" metalness={0.75} roughness={0.35} transparent opacity={0.55} />
        </mesh>
      </group>
    </Float>
  );
}

function WarmDustParticles({ scrollProgress }: SceneProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = 420;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color('#9e5b3b');
    const c2 = new THREE.Color('#b8864d');
    const c3 = new THREE.Color('#4a3427');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1.5;

      const pick = i % 3 === 0 ? c1 : i % 3 === 1 ? c2 : c3;
      col[i * 3] = pick.r;
      col[i * 3 + 1] = pick.g;
      col[i * 3 + 2] = pick.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const dt = Math.min(delta, 0.05);
    pointsRef.current.rotation.y += dt * 0.03;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      scrollProgress.current * 0.35 + state.pointer.y * 0.06,
      dt * 2
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={colors.length / 3} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.045} vertexColors transparent opacity={0.55} sizeAttenuation />
    </points>
  );
}

export default function RoyalScene3D({ scrollProgress }: SceneProps) {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.15} color="#fff7ec" />
        <hemisphereLight args={['#fff6ea', '#9e5b3b', 0.85]} />
        <directionalLight position={[5, 6, 5]} intensity={1.8} color="#fff2df" />
        <directionalLight position={[-5, -3, 3]} intensity={0.9} color="#c9935b" />
        <pointLight position={[2, 2, 3]} intensity={1.2} color="#e6c496" />

        <RoyalSculpture scrollProgress={scrollProgress} />
        <WarmDustParticles scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
