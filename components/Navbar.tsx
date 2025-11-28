import React from 'react';
import { View, User } from '../types';
import { LayoutGrid, BarChart2, Wallet, LogOut, User as UserIcon, HelpCircle, Bell } from 'lucide-react';

interface NavbarProps {
  currentView: View;
  setView: (view: View) => void;
  user: User;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView, user, onLogout }) => {
  
  const NavItem = ({ view, label, icon: Icon }: { view: View; label: string; icon?: React.ElementType }) => (
    <button
      onClick={() => setView(view)}
      className={`flex items-center gap-2 px-3 py-2 text-sm font-medium transition-colors ${
        currentView === view ? 'text-binance-yellow' : 'text-gray-300 hover:text-binance-yellow'
      }`}
    >
      {Icon && <Icon size={16} />}
      {label}
    </button>
  );

  return (
    <nav className="bg-binance-black border-b border-binance-gray/30 h-16 flex items-center justify-between px-6 sticky top-0 z-50">
      <div className="flex items-center gap-8">
        <div 
          onClick={() => setView(View.DASHBOARD)} 
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="w-8 h-8 bg-binance-yellow rounded-full flex items-center justify-center">
             <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-binance-black">
                <path d="M12 2L2 12l10 10 10-10L12 2zm0 3.5L18.5 12 12 18.5 5.5 12 12 5.5z" fill="currentColor"/>
             </svg>
          </div>
          <span className="text-xl font-bold text-binance-yellow tracking-tight">BINANCE</span>
        </div>

        <div className="hidden md:flex items-center gap-2">
          <NavItem view={View.DASHBOARD} label="Markets" icon={LayoutGrid} />
          <NavItem view={View.TRADE} label="Trade" icon={BarChart2} />
          <NavItem view={View.EARN} label="Earn" />
          <button className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-binance-yellow">Futures</button>
          <button className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-binance-yellow">NFT</button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {user.isLoggedIn ? (
          <>
            <div className="flex items-center gap-4 mr-4">
               <div className="bg-binance-cardbg p-2 rounded-full hover:bg-gray-700 cursor-pointer text-gray-400 hover:text-white">
                  <Bell size={18} />
               </div>
               <div className="hidden lg:flex flex-col items-end">
                  <span className="text-sm font-semibold text-white">{user.username}</span>
                  <span className="text-xs text-gray-400">Verified</span>
               </div>
            </div>
            
            <button 
              onClick={() => setView(View.ASSETS)}
              className="flex items-center gap-2 text-sm text-gray-300 hover:text-binance-yellow"
            >
              <Wallet size={18} />
              <span className="hidden sm:inline">Wallet</span>
            </button>
            
            <button 
              onClick={onLogout}
              className="flex items-center gap-2 text-sm text-gray-300 hover:text-binance-red ml-2"
            >
              <LogOut size={18} />
            </button>
          </>
        ) : (
          <div className="flex items-center gap-4">
             <button onClick={() => setView(View.LOGIN)} className="text-sm hover:text-binance-yellow">Log In</button>
             <button onClick={() => setView(View.LOGIN)} className="bg-binance-yellow text-binance-black px-4 py-1.5 rounded text-sm font-medium hover:brightness-110">Register</button>
          </div>
        )}
        <div className="text-gray-400 hover:text-white cursor-pointer ml-2">
            <HelpCircle size={20} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;