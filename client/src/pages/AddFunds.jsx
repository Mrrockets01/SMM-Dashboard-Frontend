import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { Wallet, CreditCard, Landmark, Coins, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

export default function AddFunds() {
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleDeposit = async (e) => {
    e.preventDefault();
    if (!amount || isNaN(amount) || amount <= 0) return;
    
    setLoading(true);
    // Mock deposit logic
    setTimeout(() => {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setSuccess(true);
        setAmount('');
        setTimeout(() => setSuccess(false), 5000);
      }, 1000);
    }, 500);
  };

  const methods = [
    { name: 'Credit Card', icon: CreditCard, color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Bank Transfer', icon: Landmark, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { name: 'Crypto', icon: Coins, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-4xl mx-auto space-y-8">
            <header>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Fund Your Wallet</h1>
              <p className="text-slate-500 font-medium">Add credits to your account instantly</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
                  <form onSubmit={handleDeposit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Amount to Deposit (USD)</label>
                      <div className="relative group">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-black text-xl group-focus-within:text-indigo-600 transition-colors">$</span>
                        <input
                          type="number"
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          placeholder="0.00"
                          className="w-full pl-10 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-xl font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {['10', '25', '50', '100'].map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setAmount(val)}
                          className="py-3 border-2 border-slate-100 rounded-xl hover:border-indigo-500 hover:text-indigo-600 hover:bg-indigo-50 transition-all font-bold text-slate-600"
                        >
                          +${val}
                        </button>
                      ))}
                    </div>

                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={loading || !amount}
                        className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-lg shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-indigo-300 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        {loading ? (
                          <>
                            <div className="animate-spin rounded-full h-5 w-5 border-2 border-white/30 border-t-white"></div>
                            Processing...
                          </>
                        ) : (
                          <>
                            Proceed to Payment
                            <ArrowRight size={20} />
                          </>
                        )}
                      </button>
                    </div>
                  </form>

                  {success && (
                    <div className="mt-6 p-4 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center gap-3 text-emerald-700 animate-in fade-in slide-in-from-top-2">
                      <CheckCircle2 size={24} className="shrink-0" />
                      <p className="font-bold">Successfully added funds to your wallet!</p>
                    </div>
                  )}
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                  <h3 className="text-lg font-bold mb-4 text-slate-800">Supported Methods</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {methods.map((method) => (
                      <div key={method.name} className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100 group hover:border-indigo-100 hover:bg-white transition-all cursor-pointer">
                        <div className={`${method.bg} ${method.color} p-2.5 rounded-lg group-hover:scale-110 transition-transform`}>
                          <method.icon size={20} />
                        </div>
                        <span className="text-sm font-bold text-slate-700">{method.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-100 relative overflow-hidden">
                  <div className="relative z-10">
                    <div className="bg-white/20 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                      <Wallet size={24} />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Secure Payments</h2>
                    <p className="text-indigo-100 text-sm mb-0 leading-relaxed">All transactions are encrypted and processed through industry-leading payment gateways.</p>
                  </div>
                  <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-white opacity-10 rounded-full blur-3xl"></div>
                </div>

                <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100 flex gap-4">
                  <AlertCircle className="text-amber-600 shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold text-amber-800 text-sm mb-1">Important Note</h4>
                    <p className="text-xs text-amber-700 leading-relaxed">Minimum deposit is $5.00. Funds are usually credited instantly but may take up to 24 hours depending on the method.</p>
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
