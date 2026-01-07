import React from 'react';

export default function Navbar({ balance, username }) {
  return (
    <nav className="flex justify-between items-center p-4 bg-card border-b">
      <div className="font-bold text-xl">TurboSMM</div>
      <div className="flex items-center gap-4">
        <div className="text-sm">
          <span className="text-muted-foreground mr-2">Balance:</span>
          <span className="font-medium">${balance || '0.00'}</span>
        </div>
        <div className="text-sm font-medium">{username || 'User'}</div>
        <button 
          onClick={() => {
            localStorage.removeItem('token');
            window.location.href = '/login';
          }}
          className="text-sm text-destructive hover:underline"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
