import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Line, Sphere, Float } from '@react-three/drei';
import * as THREE from 'three';

interface Delivery3DTrackerProps {
  status: string;
  vendorName: string;
  driverName?: string;
  customerName?: string;
  etaMinutes?: number;
}

function RoutePath() {
  const points = [
    new THREE.Vector3(-3, 0, 0),
    new THREE.Vector3(-1.5, 0.5, 0.5),
    new THREE.Vector3(0, 0.2, -0.5),
    new THREE.Vector3(1.5, 0.6, 0.5),
    new THREE.Vector3(3, 0, 0),
  ];

  const curve = new THREE.CatmullRomCurve3(points);
  const curvePoints = curve.getPoints(50);

  return (
    <group>
      <Line points={curvePoints} color="#ef4444" lineWidth={4} />
      {/* Store Marker */}
      <mesh position={[-3, 0.3, 0]}>
        <boxGeometry args={[0.6, 0.6, 0.6]} />
        <meshStandardMaterial color="#10b981" emissive="#059669" emissiveIntensity={0.6} />
      </mesh>
      {/* Customer Dropoff Pin */}
      <mesh position={[3, 0.4, 0]}>
        <coneGeometry args={[0.3, 0.8, 16]} />
        <meshStandardMaterial color="#3b82f6" emissive="#1d4ed8" emissiveIntensity={0.8} />
      </mesh>
    </group>
  );
}

function MovingVehicle({ status }: { status: string }) {
  const vehicleRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (vehicleRef.current) {
      // Move vehicle along route according to time or status state
      const t = (Math.sin(state.clock.getElapsedTime() * 0.4) + 1) / 2;
      const x = -3 + t * 6;
      const z = Math.sin(t * Math.PI * 2) * 0.5;
      vehicleRef.current.position.set(x, 0.4, z);
    }
  });

  return (
    <group ref={vehicleRef}>
      <mesh>
        <boxGeometry args={[0.7, 0.4, 0.4]} />
        <meshStandardMaterial color="#dc2626" emissive="#ef4444" emissiveIntensity={0.5} />
      </mesh>
      {/* Headlight beam */}
      <mesh position={[0.4, 0, 0]}>
        <sphereGeometry args={[0.1, 8, 8]} />
        <meshBasicMaterial color="#fef08a" />
      </mesh>
    </group>
  );
}

export const Delivery3DTracker: React.FC<Delivery3DTrackerProps> = ({
  status,
  vendorName,
  driverName,
  customerName,
  etaMinutes = 15,
}) => {
  return (
    <div className="w-full glass-panel rounded-2xl p-6 relative overflow-hidden border border-red-900/30">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 z-10 relative">
        <div>
          <span className="px-3 py-1 bg-red-950/80 border border-red-800/40 rounded-full text-xs font-semibold text-red-400">
            3D Real-Time Logistics Route
          </span>
          <h3 className="text-xl font-bold text-white mt-1">Live Delivery Tracking</h3>
          <p className="text-sm text-gray-400">
            Store: <strong className="text-white">{vendorName}</strong> → Driver:{' '}
            <strong className="text-red-400">{driverName || 'Assigning...'}</strong>
          </p>
        </div>
        <div className="px-4 py-2 bg-black/60 border border-red-600/30 rounded-xl text-right">
          <span className="text-xs text-gray-400 uppercase tracking-wider block">Estimated Arrival</span>
          <span className="text-2xl font-extrabold text-red-500">{etaMinutes} Mins</span>
        </div>
      </div>

      {/* 3D Canvas */}
      <div className="w-full h-[300px] relative rounded-xl overflow-hidden glass-card">
        <Canvas camera={{ position: [0, 3, 5], fov: 45 }}>
          <ambientLight intensity={0.8} />
          <directionalLight position={[5, 10, 5]} intensity={1.2} />
          <pointLight position={[0, 2, 0]} intensity={1.5} color="#ef4444" />
          <RoutePath />
          <MovingVehicle status={status} />
          <gridHelper args={[12, 12, '#310410', '#121217']} position={[0, -0.1, 0]} />
          <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2.2} />
        </Canvas>
      </div>

      {/* Logistics Route Key Legend */}
      <div className="grid grid-cols-3 gap-2 mt-4 text-center text-xs">
        <div className="p-2 bg-emerald-950/40 border border-emerald-800/30 rounded-lg">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 mr-1.5" />
          <span className="text-emerald-300 font-semibold">{vendorName}</span>
        </div>
        <div className="p-2 bg-red-950/40 border border-red-800/30 rounded-lg">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-red-500 mr-1.5" />
          <span className="text-red-300 font-semibold">{driverName || 'Driver Transit'}</span>
        </div>
        <div className="p-2 bg-blue-950/40 border border-blue-800/30 rounded-lg">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-blue-500 mr-1.5" />
          <span className="text-blue-300 font-semibold">{customerName || 'Dropoff Destination'}</span>
        </div>
      </div>
    </div>
  );
};
