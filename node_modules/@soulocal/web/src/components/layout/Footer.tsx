import React from 'react';
import { Zap, Heart, MapPin, Phone, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#08080a] border-t border-red-950/40 text-gray-400 py-12 px-4 sm:px-6 lg:px-8 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center text-white font-bold">
              <Zap className="w-5 h-5 fill-white" />
            </div>
            <span className="text-xl font-extrabold text-white tracking-wider">
              SOUL<span className="text-red-500">OCAL</span>
            </span>
          </div>
          <p className="text-xs leading-relaxed">
            Everything Local. Delivered Faster. Connecting community vendors, instant drivers, and customers in real-time.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Coverage Zones</h4>
          <ul className="space-y-1.5 text-xs">
            <li>Anna Nagar, Chennai</li>
            <li>T Nagar, Chennai</li>
            <li>Adyar, Chennai</li>
            <li>Velachery, Chennai</li>
            <li>Chennai Central</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Platform Roles</h4>
          <ul className="space-y-1.5 text-xs">
            <li>Customer Marketplace</li>
            <li>Vendor Operations Hub</li>
            <li>Driver Fleet Dispatch</li>
            <li>Admin Command Center</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Hyperlocal HQ</h4>
          <div className="space-y-2 text-xs">
            <p className="flex items-center space-x-2"><MapPin className="w-4 h-4 text-red-500" /> <span>Chennai, Tamil Nadu, India</span></p>
            <p className="flex items-center space-x-2"><Phone className="w-4 h-4 text-red-500" /> <span>+91 44 8800 2026</span></p>
            <p className="flex items-center space-x-2"><Mail className="w-4 h-4 text-red-500" /> <span>support@soulocal.com</span></p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 mt-8 border-t border-white/5 text-center text-xs text-gray-500">
        © 2026 SOULocal Hyperlocal Marketplace Platform. All rights reserved.
      </div>
    </footer>
  );
};
