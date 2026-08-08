import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import * as THREE from 'three';

function ProductBox({ name, category }: { name: string; category?: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.008;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef}>
        <boxGeometry args={[1.8, 2.2, 1.2]} />
        <meshStandardMaterial color="#1a0709" roughness={0.2} metalness={0.8} />
      </mesh>
      {/* Red Accent Brand Ribbon */}
      <mesh position={[0, 0, 0.61]}>
        <planeGeometry args={[1.5, 0.4]} />
        <meshBasicMaterial color="#dc2626" />
      </mesh>
    </Float>
  );
}

export const Product3DViewer: React.FC<{ productName: string; categoryName?: string }> = ({
  productName,
  categoryName,
}) => {
  return (
    <div className="w-full h-[320px] relative rounded-xl overflow-hidden glass-card">
      <div className="absolute top-3 left-3 z-10 px-3 py-1 bg-red-950/80 border border-red-800/40 rounded-full text-xs font-semibold text-red-400">
        3D Interactive Model
      </div>
      <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <pointLight position={[-2, -2, 2]} intensity={1} color="#dc2626" />
        <ProductBox name={productName} category={categoryName} />
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
};
