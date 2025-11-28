
import React from 'react';
import { View, User } from '../types';
import { Search, Bell, Download, Moon, Globe, LogOut } from 'lucide-react';

interface HeaderProps {
  user: User;
  setView: (view: View) => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, setView, onLogout }) => {
  return (
    <header className="h-16 bg-binance-bg flex items-center justify-between px-6 border-b border-binance-line z-40 fixed w-full top-0 left-0">
      {/* Left Side: Logo & Links */}
      <div className="flex items-center gap-8">
        <div 
          onClick={() => setView(View.DASHBOARD)} 
          className="flex items-center gap-2 cursor-pointer text-binance-primary hover:text-binance-primaryHover"
        >
          <svg className="w-6 h-6 text-binance-primary" viewBox="0 0 32 32" fill="currentColor"><path d="M16 0L9.8 6.2L16 12.4L22.2 6.2L16 0ZM6.2 9.8L0 16L6.2 22.2L12.4 16L6.2 9.8ZM16 19.6L9.8 25.8L16 32L22.2 25.8L16 19.6ZM25.8 9.8L19.6 16L25.8 22.2L32 16L25.8 9.8ZM16 7.4L18.8 10.2L16 13L13.2 10.2L16 7.4Z"/></svg>
          <span className="text-xl font-bold tracking-tight text-binance-primary">BINANCE</span>
        </div>
        
        <nav className="hidden xl:flex items-center space-x-1">
            <button onClick={() => setView(View.BUY_CRYPTO)} className="px-3 py-2 text-binance-textMain hover:text-binance-primary text-sm font-medium transition-colors">Buy Crypto</button>
            <button onClick={() => setView(View.DASHBOARD)} className="px-3 py-2 text-binance-textMain hover:text-binance-primary text-sm font-medium transition-colors">Markets</button>
            <button onClick={() => setView(View.TRADE)} className="px-3 py-2 text-binance-textMain hover:text-binance-primary text-sm font-medium transition-colors flex items-center gap-1">Trade</button>
            <button onClick={() => setView(View.FUTURES)} className="px-3 py-2 text-binance-textMain hover:text-binance-primary text-sm font-medium transition-colors">Futures</button>
            <button onClick={() => setView(View.EARN)} className="px-3 py-2 text-binance-textMain hover:text-binance-primary text-sm font-medium transition-colors">Earn</button>
            <button onClick={() => setView(View.SQUARE)} className="px-3 py-2 text-binance-textMain hover:text-binance-primary text-sm font-medium transition-colors">Square</button>
            <button onClick={() => setView(View.MORE)} className="px-3 py-2 text-binance-textMain hover:text-binance-primary text-sm font-medium transition-colors">More</button>
        </nav>
      </div>

      {/* Right Side: Tools & Icons */}
      <div className="flex items-center space-x-5 text-binance-textSub">
        <div className="hover:text-binance-primary cursor-pointer"><Search size={20} /></div>
        
        <button 
            onClick={() => setView(View.DEPOSIT)}
            className="hidden sm:flex items-center gap-2 bg-binance-primary hover:bg-binance-primaryHover text-binance-bg font-medium px-4 py-1.5 rounded text-sm transition-colors"
        >
            Deposit
        </button>

        <div className="relative group flex items-center gap-2 cursor-pointer" title={user.username}>
           <div className="w-7 h-7 rounded-full bg-gray-600 flex items-center justify-center text-xs text-white font-bold">
              {user.username.charAt(0).toUpperCase()}
           </div>
           {/* Dropdown for logout */}
           <div className="absolute right-0 top-full pt-2 hidden group-hover:block w-32">
              <div className="bg-binance-card border border-binance-line rounded shadow-xl py-1">
                 <button onClick={() => setView(View.ACCOUNT)} className="w-full text-left px-4 py-2 text-sm text-binance-textMain hover:bg-binance-line">
                    Account
                 </button>
                 <button onClick={() => setView(View.SETTINGS)} className="w-full text-left px-4 py-2 text-sm text-binance-textMain hover:bg-binance-line">
                    Settings
                 </button>
                 <div className="h-px bg-binance-line my-1"></div>
                 <button onClick={onLogout} className="w-full text-left px-4 py-2 text-sm text-binance-textMain hover:bg-binance-line flex items-center gap-2">
                    <LogOut size={14}/> Log Out
                 </button>
              </div>
           </div>
        </div>

        <div onClick={() => setView(View.ASSETS)} className="hover:text-binance-primary cursor-pointer">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg>
        </div>

        <div className="hover:text-binance-primary cursor-pointer"><Bell size={20} /></div>
        <div className="hover:text-binance-primary cursor-pointer hidden md:block"><Download size={20} /></div>
        <div className="hover:text-binance-primary cursor-pointer hidden md:block"><Globe size={20} /></div>
        <div className="hover:text-binance-primary cursor-pointer hidden md:block"><Moon size={20} /></div>
      </div>
    </header>
  );
};

export default Header;
