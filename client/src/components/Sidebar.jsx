import React from 'react';
import { Link } from 'react-router-dom';

export default function Sidebar() {
  return (
    <aside className="w-64 bg-card border-r h-screen sticky top-0">
      <div className="p-4 space-y-2">
        <Link to="/dashboard" className="block p-2 hover:bg-accent rounded-md">Dashboard</Link>
        <Link to="/orders" className="block p-2 hover:bg-accent rounded-md">Orders</Link>
        <Link to="/add-funds" className="block p-2 hover:bg-accent rounded-md">Wallet</Link>
        <button className="w-full text-left p-2 hover:bg-destructive/10 text-destructive rounded-md mt-4">Logout</button>
      </div>
    </aside>
  );
}
