import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { MapPin, Plus, Shield, Clock } from 'lucide-react';

export const AdminZonesPage: React.FC = () => {
  const [zones, setZones] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [fallbackTimeMinutes, setFallbackTimeMinutes] = useState('15');

  useEffect(() => {
    fetchZones();
  }, []);

  const fetchZones = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/zones');
      if (res.data.success) {
        setZones(res.data.data);
      }
    } catch (err) {
      console.error('Failed to fetch delivery zones:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateZone = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/admin/zones', {
        name,
        code,
        fallbackTimeMinutes: parseInt(fallbackTimeMinutes),
      });
      setIsModalOpen(false);
      setName('');
      setCode('');
      fetchZones();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to create zone');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Chennai Delivery Zones Manager</h1>
          <p className="text-sm text-gray-400">Configure zone clusters and driver fallback assignment durations</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl shadow-glow-purple text-xs flex items-center space-x-2 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Delivery Zone</span>
        </button>
      </div>

      {loading ? (
        <div className="py-16 text-center text-gray-400">Loading delivery zones...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {zones.map((zone) => (
            <div key={zone.id} className="glass-card p-6 rounded-2xl border border-white/5 space-y-4">
              <div className="flex justify-between items-center">
                <span className="px-3 py-1 bg-purple-950 text-purple-300 rounded-full text-xs font-bold font-mono">
                  {zone.code}
                </span>
                <span className="text-xs text-gray-400 font-bold">{zone.city}</span>
              </div>

              <h3 className="text-xl font-extrabold text-white">{zone.name}</h3>

              <div className="p-3 bg-black/40 rounded-xl space-y-2 text-xs">
                <div className="flex justify-between text-gray-400">
                  <span>Registered Vendors:</span>
                  <span className="text-white font-bold">{zone._count?.vendors || 0}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Assigned Drivers:</span>
                  <span className="text-emerald-400 font-bold">{zone._count?.driverProfiles || 0}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Adjacent Fallback:</span>
                  <span className="text-amber-400 font-bold">{zone.fallbackTimeMinutes} Mins</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md glass-panel p-6 rounded-2xl border border-purple-800/40 relative">
            <h3 className="text-xl font-bold text-white mb-4">Create New Delivery Zone</h3>
            <form onSubmit={handleCreateZone} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-gray-300 mb-1">Zone Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none"
                  placeholder="e.g. Mylapore"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-300 mb-1">Zone Code</label>
                <input
                  type="text"
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none"
                  placeholder="e.g. MY06"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-300 mb-1">Adjacent Zone Fallback (Minutes)</label>
                <input
                  type="number"
                  value={fallbackTimeMinutes}
                  onChange={(e) => setFallbackTimeMinutes(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none"
                />
              </div>

              <div className="flex space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-300 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl shadow-glow-purple"
                >
                  Save Zone
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
