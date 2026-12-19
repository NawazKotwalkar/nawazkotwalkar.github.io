import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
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
  // Track our own clamped elapsed time so tab/window switches never cause a jump
  const elapsedRef = useRef(0);
  const { viewport } = useThree();
  const isMobile = viewport.width < 4.5;

  useFrame((state, delta) => {
    const dt = document.hidden ? 0 : Math.min(delta, 0.033);
    elapsedRef.current += dt;
    const t = elapsedRef.current;

    const scroll = scrollProgress.current;
    const { x: mx, y: my } = state.pointer;

    if (groupRef.current) {
      const floatY = Math.sin(t * 1.1) * 0.12;
      const baseX = isMobile ? 0 : 1.85;
      const baseY = isMobile ? 0.85 : 0.15;
      const targetScale = isMobile ? 0.68 : 1.08;

      const targetX = baseX - (isMobile ? 0 : scroll * 2.4) + mx * (isMobile ? 0.1 : 0.25);
      const targetY = baseY + floatY - scroll * 0.5 + my * (isMobile ? 0.1 : 0.2);

      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, dt * 2.2);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, dt * 2.2);
      groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, dt * 3));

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
    <group ref={groupRef} position={[1.85, 0.15, 0]} scale={1.08}>
      {/* Frosted Champagne Glass Polyhedron (skip heavy transmission pass on mobile GPUs) */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.18, 1]} />
        {isMobile ? (
          <meshStandardMaterial
            color="#f3e7d4"
            roughness={0.2}
            metalness={0.22}
            transparent
            opacity={0.72}
          />
        ) : (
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
        )}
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
  );
}

function WarmDustParticles({ scrollProgress, count }: SceneProps & { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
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
    const dt = document.hidden ? 0 : Math.min(delta, 0.033);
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
  const isTouchDevice =
    typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        dpr={isTouchDevice ? [1, 1.25] : [1, 2]}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        gl={{ antialias: !isTouchDevice, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={1.15} color="#fff7ec" />
        <hemisphereLight args={['#fff6ea', '#9e5b3b', 0.85]} />
        <directionalLight position={[5, 6, 5]} intensity={1.8} color="#fff2df" />
        <directionalLight position={[-5, -3, 3]} intensity={0.9} color="#c9935b" />
        <pointLight position={[2, 2, 3]} intensity={1.2} color="#e6c496" />

        <RoyalSculpture scrollProgress={scrollProgress} />
        <WarmDustParticles scrollProgress={scrollProgress} count={isTouchDevice ? 140 : 420} />
      </Canvas>
    </div>
  );
}
