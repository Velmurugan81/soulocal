import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';

function NodeMarker({ position, color, label }: { position: [number, number, number]; color: string; label: string }) {
  return (
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[0.3, 0.3, 0.4, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[0, 0.4, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

export const LiveOperations3DMap: React.FC<{ activeDeliveriesCount?: number; driversCount?: number }> = ({
  activeDeliveriesCount = 3,
  driversCount = 5,
}) => {
  return (
    <div className="w-full h-[380px] relative rounded-2xl overflow-hidden glass-panel border border-red-900/40">
      <div className="absolute top-4 left-4 z-10 space-y-1">
        <span className="px-3 py-1 bg-red-950/90 border border-red-800/50 rounded-full text-xs font-bold text-red-400 uppercase tracking-widest">
          Logistics Command Center 3D
        </span>
        <h4 className="text-lg font-bold text-white">Chennai Hyperlocal Fleet Mesh</h4>
      </div>

      <Canvas camera={{ position: [5, 6, 8], fov: 40 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 15, 10]} intensity={1.5} />
        <pointLight position={[0, 4, 0]} intensity={2} color="#dc2626" />

        {/* Store Hub Nodes */}
        <NodeMarker position={[-3, 0.2, -2]} color="#10b981" label="Anna Nagar Hub" />
        <NodeMarker position={[0, 0.2, -1]} color="#10b981" label="T Nagar Hub" />
        <NodeMarker position={[3, 0.2, -2]} color="#10b981" label="Adyar Hub" />

        {/* Active Driver Scooter Nodes */}
        <Float speed={2} floatIntensity={0.8}>
          <NodeMarker position={[-1.5, 0.4, 0.5]} color="#ef4444" label="Driver Karthik" />
          <NodeMarker position={[1.2, 0.4, 1.0]} color="#ef4444" label="Driver Suresh" />
          <NodeMarker position={[2.5, 0.4, -0.5]} color="#ef4444" label="Driver Vijay" />
        </Float>

        <gridHelper args={[16, 16, '#ef4444', '#1f1f2e']} position={[0, 0, 0]} />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} maxPolarAngle={Math.PI / 2.3} />
      </Canvas>
    </div>
  );
};
