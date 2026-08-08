import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { Store, Check, X, Shield, Star, Ban } from 'lucide-react';

export const AdminVendorsPage: React.FC = () => {
  const [vendors, setVendors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/vendors');
      if (res.data.success) {
        setVendors(res.data.data);
      }
    } catch (err) {
      console.error('Failed to fetch vendors:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (vendorId: string, isApproved: boolean, isActive: boolean) => {
    try {
      await api.patch(`/admin/vendors/${vendorId}`, { isApproved, isActive });
      fetchVendors();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to update vendor status');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white">Vendor Partner Management</h1>
        <p className="text-sm text-gray-400">Approve new stores, suspend accounts, and view performance ratings</p>
      </div>

      {loading ? (
        <div className="py-16 text-center text-gray-400">Loading platform vendors...</div>
      ) : (
        <div className="glass-panel rounded-3xl overflow-hidden border border-white/5">
          <table className="w-full text-left text-xs">
            <thead className="bg-black/60 text-gray-400 font-bold uppercase tracking-wider border-b border-white/10">
              <tr>
                <th className="p-4">Store Details</th>
                <th className="p-4">Owner Name</th>
                <th className="p-4">Zone</th>
                <th className="p-4">Rating</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {vendors.map((vendor) => (
                <tr key={vendor.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4">
                    <span className="font-bold text-white text-sm block">{vendor.storeName}</span>
                    <span className="text-gray-400 text-[11px] block">{vendor.address}</span>
                  </td>
                  <td className="p-4 text-gray-300 font-semibold">{vendor.user?.name}</td>
                  <td className="p-4 text-amber-400 font-bold">{vendor.zone?.name || 'Chennai'}</td>
                  <td className="p-4 text-amber-400 font-bold">★ {vendor.rating.toFixed(1)}</td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        vendor.isApproved && vendor.isActive
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                          : 'bg-red-950 text-red-400 border border-red-800'
                      }`}
                    >
                      {vendor.isApproved && vendor.isActive ? 'APPROVED' : 'SUSPENDED'}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    {vendor.isApproved && vendor.isActive ? (
                      <button
                        onClick={() => handleToggleStatus(vendor.id, false, false)}
                        className="px-3 py-1.5 bg-red-950/80 hover:bg-red-900 border border-red-800/60 text-red-300 font-bold rounded-lg text-[11px]"
                      >
                        Suspend
                      </button>
                    ) : (
                      <button
                        onClick={() => handleToggleStatus(vendor.id, true, true)}
                        className="px-3 py-1.5 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-800/60 text-emerald-300 font-bold rounded-lg text-[11px]"
                      >
                        Approve Store
                      </button>
                    )}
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
