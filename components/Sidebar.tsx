
import React from 'react';
import { View } from '../types';
import { LayoutGrid, Wallet, List, Gift, Users, User, Settings, Layers } from 'lucide-react';

interface SidebarProps {
  currentView: View;
  setView: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const NavItem = ({ view, label, icon: Icon }: { view: View; label: string; icon: React.ElementType }) => (
    <button
      onClick={() => setView(view)}
      className={`w-full flex items-center px-6 py-3.5 text-sm font-medium transition-all duration-200 border-l-[3px] group ${
        currentView === view 
          ? 'bg-binance-line/30 text-binance-primary border-binance-primary' 
          : 'border-transparent text-binance-textSub hover:bg-binance-line/20 hover:text-binance-textMain'
      }`}
    >
      <Icon size={18} className={`mr-3 transition-colors ${currentView === view ? 'text-binance-primary' : 'group-hover:text-binance-textMain'}`} />
      {label}
    </button>
  );

  return (
    <aside className="w-64 bg-binance-bg border-r border-binance-line hidden md:flex flex-col flex-shrink-0 z-30 pt-20 overflow-y-auto">
      <nav className="flex-1 space-y-1">
        <NavItem view={View.DASHBOARD} label="Dashboard" icon={LayoutGrid} />
        
        <div className="relative group">
           <NavItem view={View.ASSETS} label="Assets" icon={Wallet} />
        </div>
        
        <NavItem view={View.ORDERS} label="Orders" icon={List} />
        
        <NavItem view={View.REWARDS} label="Rewards Hub" icon={Gift} />
        <NavItem view={View.REFERRAL} label="Referral" icon={Users} />
        <NavItem view={View.ACCOUNT} label="Account" icon={User} />
        <NavItem view={View.SUB_ACCOUNTS} label="Sub Accounts" icon={Layers} />
        <NavItem view={View.SETTINGS} label="Settings" icon={Settings} />
      </nav>
    </aside>
  );
};

export default Sidebar;
