import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sphere, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

function StoreBuilding() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.15;
    }
  });

  return (
    <group position={[-2.2, -0.2, 0]}>
      {/* Base Store */}
      <mesh ref={meshRef} position={[0, 0.8, 0]}>
        <boxGeometry args={[1.8, 1.4, 1.4]} />
        <meshStandardMaterial color="#1a0709" roughness={0.3} metalness={0.7} />
      </mesh>
      {/* Store Roof Canopy */}
      <mesh position={[0, 1.6, 0.2]}>
        <boxGeometry args={[2.0, 0.2, 1.6]} />
        <meshStandardMaterial color="#dc2626" emissive="#7f1d1d" emissiveIntensity={0.5} />
      </mesh>
      {/* Store Neon Sign */}
      <mesh position={[0, 1.9, 0.8]}>
        <boxGeometry args={[1.2, 0.3, 0.1]} />
        <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
}

function DeliveryVehicle() {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.x = Math.sin(state.clock.getElapsedTime() * 1.2) * 1.5;
      groupRef.current.position.z = Math.cos(state.clock.getElapsedTime() * 1.2) * 0.5;
      groupRef.current.rotation.y = Math.cos(state.clock.getElapsedTime() * 1.2) * 0.4 + Math.PI / 2;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Vehicle Body */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[1.2, 0.6, 0.7]} />
        <meshStandardMaterial color="#dc2626" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Vehicle Cargo Box */}
      <mesh position={[-0.4, 0.9, 0]}>
        <boxGeometry args={[0.7, 0.7, 0.65]} />
        <meshStandardMaterial color="#111115" emissive="#310410" emissiveIntensity={0.4} />
      </mesh>
      {/* Wheels */}
      <mesh position={[-0.4, 0.2, 0.38]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.1, 16]} />
        <meshStandardMaterial color="#050505" />
      </mesh>
      <mesh position={[-0.4, 0.2, -0.38]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.1, 16]} />
        <meshStandardMaterial color="#050505" />
      </mesh>
      <mesh position={[0.4, 0.2, 0.38]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.1, 16]} />
        <meshStandardMaterial color="#050505" />
      </mesh>
      <mesh position={[0.4, 0.2, -0.38]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.1, 16]} />
        <meshStandardMaterial color="#050505" />
      </mesh>
    </group>
  );
}

function DeliveryPackage() {
  const boxRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (boxRef.current) {
      boxRef.current.rotation.x += 0.01;
      boxRef.current.rotation.y += 0.015;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
      <mesh ref={boxRef} position={[2.2, 1.2, 0]}>
        <boxGeometry args={[0.9, 0.9, 0.9]} />
        <meshStandardMaterial color="#d97706" roughness={0.5} />
      </mesh>
    </Float>
  );
}

function LocationPin() {
  return (
    <Float speed={3} floatIntensity={2}>
      <group position={[2.2, 2.3, 0]}>
        <mesh>
          <coneGeometry args={[0.3, 0.8, 16]} />
          <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={1} />
        </mesh>
        <Sphere args={[0.2, 16, 16]} position={[0, 0.4, 0]}>
          <meshStandardMaterial color="#ffffff" />
        </Sphere>
      </group>
    </Float>
  );
}

function FloatingParticles() {
  return (
    <group>
      {Array.from({ length: 25 }).map((_, i) => (
        <Float key={i} speed={1 + Math.random() * 2} floatIntensity={2}>
          <mesh position={[(Math.random() - 0.5) * 8, Math.random() * 4 - 1, (Math.random() - 0.5) * 6]}>
            <sphereGeometry args={[0.04 + Math.random() * 0.04, 8, 8]} />
            <meshBasicMaterial color={i % 2 === 0 ? '#ef4444' : '#f8fafc'} transparent opacity={0.6} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export const Hero3DScene: React.FC = () => {
  return (
    <div className="w-full h-[450px] lg:h-[550px] relative rounded-2xl overflow-hidden glass-panel">
      {/* Red ambient background glow */}
      <div className="glow-ambient-red -top-20 -left-20 w-96 h-96" />
      <div className="glow-ambient-red -bottom-20 -right-20 w-96 h-96" />

      <Canvas camera={{ position: [0, 2.5, 6], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-3, 3, 2]} intensity={2} color="#ef4444" />
        <pointLight position={[3, 3, 2]} intensity={1.5} color="#b91c1c" />

        <StoreBuilding />
        <DeliveryVehicle />
        <DeliveryPackage />
        <LocationPin />
        <FloatingParticles />

        {/* Floor Grid Ground */}
        <gridHelper args={[20, 20, '#dc2626', '#1f1f2e']} position={[0, -0.5, 0]} />

        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.8} maxPolarAngle={Math.PI / 2.2} minPolarAngle={Math.PI / 4} />
      </Canvas>
    </div>
  );
};
