import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { Bike, Shield, Check, X, MapPin } from 'lucide-react';

export const AdminDriversPage: React.FC = () => {
  const [drivers, setDrivers] = useState<any[]>([]);
  const [zones, setZones] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDriversAndZones();
  }, []);

  const fetchDriversAndZones = async () => {
    try {
      setLoading(true);
      const [dRes, zRes] = await Promise.all([
        api.get('/admin/drivers'),
        api.get('/admin/zones'),
      ]);
      if (dRes.data.success) setDrivers(dRes.data.data);
      if (zRes.data.success) setZones(zRes.data.data);
    } catch (err) {
      console.error('Failed to fetch driver management data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateZone = async (driverId: string, zoneId: string) => {
    try {
      await api.patch(`/admin/drivers/${driverId}`, { zoneId });
      fetchDriversAndZones();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to update zone');
    }
  };

  const handleToggleApprove = async (driverId: string, isApproved: boolean) => {
    try {
      await api.patch(`/admin/drivers/${driverId}`, { isApproved });
      fetchDriversAndZones();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to update approval status');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white">Driver Fleet Management</h1>
        <p className="text-sm text-gray-400">Assign fleet zones, verify driver licenses, and approve registrations</p>
      </div>

      {loading ? (
        <div className="py-16 text-center text-gray-400">Loading driver fleet data...</div>
      ) : (
        <div className="glass-panel rounded-3xl overflow-hidden border border-white/5">
          <table className="w-full text-left text-xs">
            <thead className="bg-black/60 text-gray-400 font-bold uppercase tracking-wider border-b border-white/10">
              <tr>
                <th className="p-4">Driver Name</th>
                <th className="p-4">Vehicle Details</th>
                <th className="p-4">Current Status</th>
                <th className="p-4">Assigned Zone</th>
                <th className="p-4">Total Deliveries</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {drivers.map((driver) => (
                <tr key={driver.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4">
                    <span className="font-bold text-white text-sm block">{driver.user?.name}</span>
                    <span className="text-gray-400 text-[11px] block">{driver.user?.phone}</span>
                  </td>
                  <td className="p-4">
                    <span className="font-semibold text-white block">{driver.vehicleType}</span>
                    <span className="text-gray-400 text-[11px] block">{driver.vehicleNumber}</span>
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        driver.status === 'ONLINE'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                          : driver.status === 'BUSY'
                          ? 'bg-amber-950 text-amber-400 border border-amber-800'
                          : 'bg-gray-800 text-gray-400'
                      }`}
                    >
                      {driver.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <select
                      value={driver.zoneId || ''}
                      onChange={(e) => handleUpdateZone(driver.id, e.target.value)}
                      className="bg-black/60 border border-white/10 text-xs text-emerald-400 font-bold rounded-lg px-2 py-1 focus:outline-none"
                    >
                      <option value="">No Zone</option>
                      {zones.map((z) => (
                        <option key={z.id} value={z.id}>
                          {z.name}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="p-4 text-white font-bold">{driver.totalDeliveries} Completed</td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleToggleApprove(driver.id, !driver.isApproved)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-all ${
                        driver.isApproved
                          ? 'bg-red-950/80 border-red-800 text-red-300'
                          : 'bg-emerald-950/80 border-emerald-800 text-emerald-300'
                      }`}
                    >
                      {driver.isApproved ? 'Suspend' : 'Approve Driver'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
