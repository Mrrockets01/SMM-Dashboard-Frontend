import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { useLocation } from 'wouter';

export default function AddFunds() {
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [, setLocation] = useLocation();

  const handleDeposit = async (e) => {
    e.preventDefault();
    if (!amount || isNaN(amount) || amount <= 0) return;
    
    setLoading(true);
    // Mock deposit logic
    setTimeout(() => {
      setLoading(false);
      alert(`Successfully added $${amount} to your wallet!`);
      setAmount('');
    }, 1000);
  };

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="p-6">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <h1 className="text-2xl font-bold mb-2">Fund Wallet</h1>
              <p className="text-gray-500 mb-8">Add funds to your account to place new orders.</p>

              <form onSubmit={handleDeposit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Amount (USD)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">$</span>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  {['10', '25', '50', '100'].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setAmount(val)}
                      className="py-2 border border-gray-200 rounded-lg hover:border-indigo-500 hover:text-indigo-600 transition-all font-medium"
                    >
                      +${val}
                    </button>
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-indigo-700 active:scale-[0.98] transition-all disabled:opacity-50"
                >
                  {loading ? 'Processing...' : 'Deposit Funds'}
                </button>
              </form>

              <div className="mt-12 grid grid-cols-3 gap-4 opacity-50 grayscale select-none">
                <div className="p-4 border rounded-lg text-center font-bold text-xs uppercase tracking-widest">VISA</div>
                <div className="p-4 border rounded-lg text-center font-bold text-xs uppercase tracking-widest">PayPal</div>
                <div className="p-4 border rounded-lg text-center font-bold text-xs uppercase tracking-widest">Crypto</div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
