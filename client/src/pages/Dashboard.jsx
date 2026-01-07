import React from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

export default function Dashboard() {
  const cards = [
    { title: 'Total Balance', value: '$50.00', color: 'bg-blue-50' },
    { title: 'Total Orders', value: '1,234', color: 'bg-green-50' },
    { title: 'Transactions', value: '48', color: 'bg-purple-50' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="p-6">
          <h1 className="text-2xl font-bold mb-6 text-gray-800">Dashboard Overview</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {cards.map((card, index) => (
              <div key={index} className={`${card.color} p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between`}>
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">{card.title}</h3>
                <p className="text-3xl font-bold text-gray-900 mt-2">{card.value}</p>
              </div>
            ))}
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
            <div className="max-w-md mx-auto">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Ready to boost your social presence?</h2>
              <p className="text-gray-500 mb-6">Start by placing a new order or check out our services list.</p>
              <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors">
                New Order
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
