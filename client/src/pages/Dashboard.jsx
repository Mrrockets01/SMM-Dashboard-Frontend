import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { getDashboardData } from '../services/api';
import { Link } from 'wouter';
import { ShoppingCart, Wallet, BarChart3, TrendingUp, Plus } from 'lucide-react';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('No authentication token found. Please login.');
        setLoading(false);
        return;
      }

      try {
        const dashboardData = await getDashboardData(token);
        setData(dashboardData);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch dashboard data.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen bg-slate-50 items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          <p className="text-slate-500 font-medium">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen bg-slate-50 items-center justify-center p-4">
        <div className="bg-red-50 text-red-600 p-6 rounded-2xl border border-red-100 shadow-sm max-w-md w-full text-center">
          <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold mb-1">Connection Error</h3>
          <p className="text-sm opacity-90 mb-4">{error}</p>
          <Link href="/login">
            <button className="bg-red-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-red-700 transition-all">
              Return to Login
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const stats = [
    { title: 'Current Balance', value: `$${data?.balance || '0.00'}`, icon: Wallet, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { title: 'Active Orders', value: data?.totalOrders || '0', icon: ShoppingCart, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { title: 'Total Spent', value: `$${(data?.totalOrders * 1.25 || 0).toFixed(2)}`, icon: BarChart3, color: 'text-blue-600', bg: 'bg-blue-50' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar balance={data?.balance} username={data?.username} />
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Dashboard</h1>
                <p className="text-slate-500 font-medium">Welcome back, {data?.username || 'User'}!</p>
              </div>
              <Link href="/new-order">
                <button className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all transform hover:-translate-y-0.5 active:scale-[0.98]">
                  <Plus size={20} />
                  New Order
                </button>
              </Link>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-5 hover:shadow-md transition-shadow">
                  <div className={`${stat.bg} ${stat.color} p-4 rounded-2xl`}>
                    <stat.icon size={28} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">{stat.title}</h3>
                    <p className="text-3xl font-extrabold text-slate-900">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <TrendingUp className="text-indigo-600" size={24} />
                    Recent Activity
                  </h2>
                  <Link href="/orders" className="text-indigo-600 font-bold text-sm hover:underline">View All</Link>
                </div>
                <div className="p-0">
                  {data?.recentTransactions?.length > 0 ? (
                    <div className="divide-y divide-slate-50">
                      {data.recentTransactions.map((tx, idx) => (
                        <div key={tx.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-xs">
                              {tx.id}
                            </div>
                            <div>
                              <p className="font-bold text-slate-800 text-sm">Order #{tx.id}</p>
                              <p className="text-xs text-slate-500">{new Date(tx.createdAt).toLocaleDateString()}</p>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            tx.status === 'completed' ? 'bg-green-100 text-green-700' : 
                            tx.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'
                          }`}>
                            {tx.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-12 text-center">
                      <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <ShoppingCart className="text-slate-300" size={32} />
                      </div>
                      <p className="text-slate-500 font-medium">No recent orders yet</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-8">
                <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-8 text-white shadow-xl shadow-indigo-100 relative overflow-hidden">
                  <div className="relative z-10">
                    <h2 className="text-2xl font-bold mb-2">Need Help?</h2>
                    <p className="text-indigo-100 text-sm mb-6 leading-relaxed">Our support team is available 24/7 to assist with any questions or order issues.</p>
                    <button className="bg-white text-indigo-600 px-6 py-2 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors">
                      Open Ticket
                    </button>
                  </div>
                  <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-white opacity-5 rounded-full blur-3xl"></div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                  <h3 className="text-lg font-bold mb-4">Quick Stats</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-500">Service Success Rate</span>
                      <span className="font-bold text-slate-900">99.8%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-indigo-500 h-full w-[99.8%]"></div>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-500">Avg. Delivery Time</span>
                      <span className="font-bold text-slate-900">&lt; 15 mins</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full w-[85%]"></div>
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
