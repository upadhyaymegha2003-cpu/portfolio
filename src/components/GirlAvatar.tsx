import { Canvas } from '@react-three/fiber';
import { Float, ContactShadows, OrbitControls, Cylinder, Sphere, Torus } from '@react-three/drei';
import { Suspense } from 'react';

function Avatar() {
  return (
    <Float speed={2.5} rotationIntensity={0.5} floatIntensity={1.5}>
      <group position={[0, -0.5, 0]} scale={1.3}>
        {/* Torso / Shirt */}
        <Cylinder args={[0.45, 0.7, 1.2, 32]} position={[0, -0.8, 0]}>
          <meshStandardMaterial color="#ec4899" roughness={0.7} />
        </Cylinder>

        {/* Neck */}
        <Cylinder args={[0.15, 0.18, 0.4, 16]} position={[0, -0.1, 0]}>
          <meshStandardMaterial color="#ffcdb2" roughness={0.4} />
        </Cylinder>

        {/* Head */}
        <Sphere args={[0.6, 32, 32]} position={[0, 0.5, 0]}>
          <meshStandardMaterial color="#ffcdb2" roughness={0.4} />
        </Sphere>

        {/* Hair Base */}
        <Sphere args={[0.65, 32, 32]} position={[0, 0.55, -0.05]}>
          <meshStandardMaterial color="#1f2937" roughness={0.9} />
        </Sphere>

        {/* Hair Bun */}
        <Sphere args={[0.3, 32, 32]} position={[0, 1.1, -0.3]}>
          <meshStandardMaterial color="#1f2937" roughness={0.9} />
        </Sphere>

        {/* Glasses (Black Frame) */}
        <group position={[0, 0.55, 0.53]}>
          {/* Left Lens */}
          <Torus args={[0.18, 0.04, 16, 32]} position={[-0.22, 0, 0]}>
            <meshStandardMaterial color="#000000" roughness={0.2} metalness={0.5} />
          </Torus>
          {/* Right Lens */}
          <Torus args={[0.18, 0.04, 16, 32]} position={[0.22, 0, 0]}>
            <meshStandardMaterial color="#000000" roughness={0.2} metalness={0.5} />
          </Torus>
          {/* Bridge */}
          <Cylinder args={[0.02, 0.02, 0.1, 8]} position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <meshStandardMaterial color="#000000" roughness={0.2} metalness={0.5} />
          </Cylinder>
          {/* Temples (Arms of the glasses) */}
          <Cylinder args={[0.02, 0.02, 0.5, 8]} position={[-0.4, 0, -0.2]} rotation={[Math.PI / 2, 0, -0.1]}>
            <meshStandardMaterial color="#000000" roughness={0.2} metalness={0.5} />
          </Cylinder>
          <Cylinder args={[0.02, 0.02, 0.5, 8]} position={[0.4, 0, -0.2]} rotation={[Math.PI / 2, 0, 0.1]}>
            <meshStandardMaterial color="#000000" roughness={0.2} metalness={0.5} />
          </Cylinder>
        </group>
      </group>
    </Float>
  );
}

export default function GirlAvatar() {
  return (
    <div className="w-full h-full min-h-[400px] md:min-h-[600px] cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 10, 10]} intensity={1.5} castShadow />
          <directionalLight position={[-10, -10, -10]} intensity={0.5} color="#ec4899" />
          
          <Avatar />
          
          <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2} far={4} color="#ec4899" />
          
          <OrbitControls 
            enableZoom={false} 
            enablePan={false}
            minPolarAngle={Math.PI / 3} 
            maxPolarAngle={Math.PI / 2}
            autoRotate
            autoRotateSpeed={1.5}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
