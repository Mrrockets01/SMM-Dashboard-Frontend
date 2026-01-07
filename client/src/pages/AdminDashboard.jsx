import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { Users, ShoppingBag, DollarSign, Activity, ArrowUpRight, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
  const [stats] = useState({
    totalUsers: 1248,
    totalOrders: 15432,
    totalRevenue: '$84,250.00',
    pendingOrders: 24,
    growth: '+12.5%'
  });

  const recentOrders = [
    { id: 1024, user: 'alex_growth', amount: '$45.00', status: 'Pending' },
    { id: 1023, user: 'social_pro', amount: '$12.50', status: 'Completed' },
    { id: 1022, user: 'marketing_ninja', amount: '$120.00', status: 'Processing' },
    { id: 1021, user: 'influencer_kit', amount: '$8.00', status: 'Completed' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Admin Panel</h1>
                <p className="text-slate-500 font-medium">System overview and performance metrics</p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm border border-slate-100">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-bold text-slate-600">System Live</span>
              </div>
            </header>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 group hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-indigo-50 text-indigo-600 p-3 rounded-xl">
                    <Users size={24} />
                  </div>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">{stats.growth}</span>
                </div>
                <h3 className="text-sm font-semibold text-slate-500 uppercase">Total Users</h3>
                <p className="text-3xl font-extrabold text-slate-900 mt-1">{stats.totalUsers.toLocaleString()}</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 group hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
                    <ShoppingBag size={24} />
                  </div>
                </div>
                <h3 className="text-sm font-semibold text-slate-500 uppercase">Total Orders</h3>
                <p className="text-3xl font-extrabold text-slate-900 mt-1">{stats.totalOrders.toLocaleString()}</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 group hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-emerald-50 text-emerald-600 p-3 rounded-xl">
                    <DollarSign size={24} />
                  </div>
                </div>
                <h3 className="text-sm font-semibold text-slate-500 uppercase">Total Revenue</h3>
                <p className="text-3xl font-extrabold text-emerald-600 mt-1">{stats.totalRevenue}</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 group hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-amber-50 text-amber-600 p-3 rounded-xl">
                    <Activity size={24} />
                  </div>
                </div>
                <h3 className="text-sm font-semibold text-slate-500 uppercase">Pending</h3>
                <p className="text-3xl font-extrabold text-amber-600 mt-1">{stats.pendingOrders}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800">
                    <TrendingUp size={22} className="text-indigo-600" />
                    Latest Orders
                  </h2>
                  <button className="text-indigo-600 font-bold text-sm">View All</button>
                </div>
                <div className="divide-y divide-slate-50">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs text-slate-500">
                          #{order.id}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">{order.user}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{order.amount}</p>
                        </div>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        order.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' :
                        order.status === 'Pending' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-800">
                  <Activity size={22} className="text-indigo-600" />
                  System Health
                </h2>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm font-bold">
                      <span className="text-slate-500">API Gateway</span>
                      <span className="text-emerald-600">Operational</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 w-[99.9%]"></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm font-bold">
                      <span className="text-slate-500">Database Engine</span>
                      <span className="text-emerald-600">Operational</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 w-[99.4%]"></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm font-bold">
                      <span className="text-slate-500">Order Processor</span>
                      <span className="text-emerald-600">Operational</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 w-[100%]"></div>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-slate-50 mt-4 flex justify-between">
                    <div className="text-center">
                      <p className="text-2xl font-black text-slate-900">42ms</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Latency</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-black text-slate-900">0%</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Error Rate</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-black text-slate-900">99.99%</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Uptime</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
