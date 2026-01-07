import React from 'react';
import { useFocusMode } from '../hooks/use-focus-mode';
import { Maximize2, Minimize2, LogOut } from 'lucide-react';

export default function Navbar({ balance, username }) {
  const { isFocusMode, toggleFocusMode } = useFocusMode();

  return (
    <nav className={`flex justify-between items-center p-4 bg-card border-b transition-all duration-300 ${isFocusMode ? 'py-2 opacity-50 hover:opacity-100' : ''}`}>
      <div className="font-bold text-xl flex items-center gap-2">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">T</div>
        <span className={isFocusMode ? 'hidden md:block' : ''}>TurboSMM</span>
      </div>
      <div className="flex items-center gap-4">
        {!isFocusMode && (
          <div className="hidden md:flex items-center gap-4 mr-4">
            <div className="text-sm">
              <span className="text-muted-foreground mr-2">Balance:</span>
              <span className="font-bold text-emerald-600">${balance || '0.00'}</span>
            </div>
            <div className="text-sm font-bold bg-slate-100 px-3 py-1 rounded-full">{username || 'User'}</div>
          </div>
        )}
        
        <button 
          onClick={toggleFocusMode}
          title={isFocusMode ? "Exit Focus Mode" : "Enter Focus Mode"}
          className={`p-2 rounded-xl transition-all ${isFocusMode ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
        >
          {isFocusMode ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
        </button>

        <button 
          onClick={() => {
            localStorage.removeItem('token');
            window.location.href = '/login';
          }}
          className="p-2 text-destructive hover:bg-destructive/10 rounded-xl transition-colors"
          title="Logout"
        >
          <LogOut size={18} />
        </button>
      </div>
    </nav>
  );
}
