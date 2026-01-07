import React from 'react';

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-card border-b">
      <div className="font-bold text-xl">TurboSMM</div>
      <div className="flex items-center gap-4">
        <div className="text-sm">
          <span className="text-muted-foreground mr-2">Balance:</span>
          <span className="font-medium">$50.00</span>
        </div>
        <div className="text-sm font-medium">Demo User</div>
        <button className="text-sm text-destructive hover:underline">Logout</button>
      </div>
    </nav>
  );
}
