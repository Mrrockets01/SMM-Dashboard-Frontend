import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useFocusMode } from '../hooks/use-focus-mode';
import { LayoutDashboard, ShoppingBag, Wallet, Settings, ShieldCheck, Zap } from 'lucide-react';

export default function Sidebar() {
  const { isFocusMode } = useFocusMode();
  const location = useLocation();

  if (isFocusMode) return null;

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'New Order', path: '/new-order', icon: Zap },
    { name: 'Services', path: '/services', icon: ShoppingBag },
    { name: 'Orders', path: '/orders', icon: ShoppingBag },
    { name: 'Wallet', path: '/add-funds', icon: Wallet },
    { name: 'Admin', path: '/admin', icon: ShieldCheck },
  ];

  return (
    <aside className="w-64 bg-white border-r h-screen sticky top-0 flex flex-col shadow-sm transition-all duration-300">
      <div className="p-6 border-b border-slate-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
            <Zap size={24} fill="white" />
          </div>
          <span className="font-black text-xl tracking-tighter text-slate-900 uppercase">TurboSMM</span>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-2 py-8">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.path}
              to={item.path} 
              className={`flex items-center gap-3 p-3 rounded-2xl font-bold transition-all ${
                isActive 
                ? 'bg-indigo-50 text-indigo-600 shadow-sm shadow-indigo-100' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
              }`}
            >
              <item.icon size={20} className={isActive ? 'text-indigo-600' : 'text-slate-400'} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </div>

      <div className="p-6 border-t border-slate-50">
        <Link to="/settings" className="flex items-center gap-3 p-3 text-slate-400 hover:text-slate-600 transition-colors font-bold text-sm">
          <Settings size={18} />
          <span>Settings</span>
        </Link>
      </div>
    </aside>
  );
}
