import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { useLocation } from 'wouter';
import axios from 'axios';
import { Search, Filter, ArrowUpRight, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [, setLocation] = useLocation();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLocation('/login');
      return;
    }

    const fetchOrders = async () => {
      try {
        const res = await axios.get('/api/orders', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrders(res.data);
      } catch (err) {
        console.error('Failed to fetch orders', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [setLocation]);

  const filteredOrders = orders.filter(order => 
    order.id.toString().includes(searchTerm) || 
    order.serviceId.toString().includes(searchTerm)
  );

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Order History</h1>
                <p className="text-slate-500 font-medium">Manage and track your social media boosts</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search by ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full md:w-64 transition-all"
                  />
                </div>
                <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors">
                  <Filter size={20} />
                </button>
              </div>
            </header>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider border-b border-slate-100">
                      <th className="px-6 py-5">Order ID</th>
                      <th className="px-6 py-5">Service Details</th>
                      <th className="px-6 py-5">Link / Target</th>
                      <th className="px-6 py-5 text-center">Quantity</th>
                      <th className="px-6 py-5">Charge</th>
                      <th className="px-6 py-5">Status</th>
                      <th className="px-6 py-5">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {loading ? (
                      Array(5).fill(0).map((_, i) => (
                        <tr key={i} className="animate-pulse">
                          <td colSpan={7} className="px-6 py-6 h-16 bg-white"></td>
                        </tr>
                      ))
                    ) : filteredOrders.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-6 py-20 text-center">
                          <div className="max-w-xs mx-auto">
                            <div className="bg-slate-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                              <AlertCircle className="text-slate-300" size={24} />
                            </div>
                            <p className="text-slate-500 font-bold mb-1">No orders found</p>
                            <p className="text-xs text-slate-400">Try adjusting your search terms or place your first order.</p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      filteredOrders.map((order) => (
                        <tr key={order.id} className="hover:bg-slate-50/50 transition-colors group">
                          <td className="px-6 py-5">
                            <span className="font-bold text-slate-900 text-sm">#{order.id}</span>
                            <p className="text-[10px] text-slate-400 font-medium uppercase mt-0.5">
                              {new Date(order.createdAt).toLocaleDateString()}
                            </p>
                          </td>
                          <td className="px-6 py-5">
                            <div className="flex flex-col">
                              <span className="text-sm font-bold text-indigo-600">Service {order.serviceId}</span>
                              <span className="text-xs text-slate-500 line-clamp-1 max-w-[200px]">Premium Social Media Growth</span>
                            </div>
                          </td>
                          <td className="px-6 py-5">
                            <a href={order.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-indigo-600 font-medium group/link">
                              <span className="truncate max-w-[140px]">{order.link}</span>
                              <ArrowUpRight size={14} className="opacity-0 group-hover/link:opacity-100 transition-opacity" />
                            </a>
                          </td>
                          <td className="px-6 py-5 text-center">
                            <span className="text-sm font-bold text-slate-700">{order.quantity.toLocaleString()}</span>
                          </td>
                          <td className="px-6 py-5">
                            <span className="text-sm font-extrabold text-slate-900">${parseFloat(order.charge).toFixed(2)}</span>
                          </td>
                          <td className="px-6 py-5">
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                              order.status === 'completed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                              order.status === 'pending' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                              'bg-slate-50 text-slate-600 border border-slate-100'
                            }`}>
                              {order.status === 'completed' && <CheckCircle2 size={12} />}
                              {order.status === 'pending' && <Clock size={12} />}
                              {order.status}
                            </span>
                          </td>
                          <td className="px-6 py-5">
                            <button className="text-slate-400 hover:text-indigo-600 p-2 rounded-lg hover:bg-white transition-all shadow-none hover:shadow-sm">
                              <ArrowUpRight size={18} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
