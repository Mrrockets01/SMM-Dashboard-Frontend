import React from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="p-6">
          <h1 className="text-2xl font-bold mb-4">Dashboard Page</h1>
          <div className="bg-card p-4 rounded-md border border-dashed text-center text-muted-foreground">
            Welcome to your SMM Dashboard!
          </div>
        </main>
      </div>
    </div>
  );
}
