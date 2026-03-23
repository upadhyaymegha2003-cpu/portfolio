import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function InfinityGrid() {
  const groupRef = useRef<THREE.Group>(null);
  const gridRef = useRef<THREE.GridHelper>(null);

  // Create an infinity (figure-8) curve
  const curve = useMemo(() => {
    const points = [];
    for (let t = 0; t <= Math.PI * 2; t += 0.05) {
      points.push(
        new THREE.Vector3(
          Math.sin(t) * 8,
          Math.sin(t) * Math.cos(t) * 8,
          Math.cos(t) * 4
        )
      );
    }
    return new THREE.CatmullRomCurve3(points, true);
  }, []);

  useFrame((state) => {
    const scrollY = window.scrollY;
    
    // Zoom in and out based on scroll
    // Base Z is 15, moves closer as you scroll, then loops or just moves based on scroll height
    const targetZ = 15 - (scrollY * 0.003);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, Math.max(targetZ, 2), 0.1);
    
    // Rotate the infinity shape slowly
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }

    // Move the grid to simulate forward movement
    if (gridRef.current) {
      gridRef.current.position.z = (state.clock.elapsedTime * 2) % 2;
    }
  });

  return (
    <>
      <group ref={groupRef} position={[0, 2, -5]}>
        <mesh>
          <tubeGeometry args={[curve, 128, 0.4, 16, true]} />
          <meshBasicMaterial color="#E8CCD7" wireframe={true} transparent opacity={0.15} />
        </mesh>
        <mesh>
          <tubeGeometry args={[curve, 128, 0.45, 16, true]} />
          <meshBasicMaterial color="#f472b6" wireframe={true} transparent opacity={0.05} />
        </mesh>
      </group>
      
      {/* Floor Grid */}
      <gridHelper 
        ref={gridRef}
        args={[100, 100, '#f472b6', '#E8CCD7']} 
        position={[0, -4, 0]} 
      />
      <mesh position={[0, -4.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshBasicMaterial color="#050505" transparent opacity={0.9} />
      </mesh>
    </>
  );
}

export default function Canvas3D() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
        <fog attach="fog" args={['#050505', 5, 30]} />
        <InfinityGrid />
      </Canvas>
    </div>
  );
}
