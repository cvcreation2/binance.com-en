
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Assets from './pages/Assets';
import Orders from './pages/Orders';
import Trade from './pages/Trade'; 
import Login from './pages/Login';
import Settings from './pages/Settings';
import Account from './pages/Account';
import Deposit from './pages/Deposit';
import Placeholder from './pages/Placeholder';
import SecurityModal from './components/SecurityModal';
import { View, User, Ticker } from './types';

// Mock Initial Data
const INITIAL_TICKERS: Ticker[] = [
  { symbol: 'BTC', price: 67450.25, change24h: 2.45, volume: 45021000, high: 68100, low: 66500 },
  { symbol: 'ETH', price: 3250.80, change24h: -1.20, volume: 21050000, high: 3350, low: 3180 },
  { symbol: 'BNB', price: 595.15, change24h: 0.85, volume: 5600000, high: 602, low: 590 },
  { symbol: 'SOL', price: 145.60, change24h: 5.10, volume: 12500000, high: 148, low: 139 },
  { symbol: 'XRP', price: 0.62, change24h: -0.45, volume: 8500000, high: 0.64, low: 0.61 },
  { symbol: 'ADA', price: 0.45, change24h: 1.15, volume: 4200000, high: 0.46, low: 0.44 },
];

export default function App() {
  const [currentView, setCurrentView] = useState<View>(View.LOGIN);
  const [user, setUser] = useState<User>({
    username: '',
    isLoggedIn: false,
    balance: { USDT: 0, BTC: 0, ETH: 0, BNB: 0 }
  });
  const [tickers, setTickers] = useState<Ticker[]>(INITIAL_TICKERS);
  const [activeTicker, setActiveTicker] = useState<Ticker>(INITIAL_TICKERS[0]);
  const [isSecurityModalOpen, setIsSecurityModalOpen] = useState(false);
  const [securityModalContent, setSecurityModalContent] = useState({
      title: "Transfer Restricted",
      message: "For security reasons, new accounts cannot transfer to an external wallet or another Binance user with no previous transaction history. A minimum transaction of $50 is required to enable transfer and send."
  });

  // Simulate Live Prices
  useEffect(() => {
    const interval = setInterval(() => {
      setTickers(currentTickers => 
        currentTickers.map(t => ({
          ...t,
          price: t.price * (1 + (Math.random() - 0.5) * 0.002) // 0.2% variance
        }))
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Update active ticker price when tickers update
  useEffect(() => {
    const updated = tickers.find(t => t.symbol === activeTicker.symbol);
    if (updated) setActiveTicker(updated);
  }, [tickers, activeTicker.symbol]);

  const handleLogin = (username: string) => {
    // Setting balance to equal approximately 48,734 USDT based on tickers
    setUser({
      username,
      isLoggedIn: true,
      balance: {
        USDT: 18740.00,
        BTC: 0.25,
        ETH: 3.65,
        BNB: 15.0
      }
    });
    setCurrentView(View.DASHBOARD);
  };

  const handleLogout = () => {
    setUser({ username: '', isLoggedIn: false, balance: { USDT: 0, BTC: 0, ETH: 0, BNB: 0 } });
    setCurrentView(View.LOGIN);
  };

  const handleDeductBalance = (symbol: string, amount: number) => {
      setUser(prev => {
          const currentBalance = prev.balance[symbol] || 0;
          const newBalance = Math.max(0, currentBalance - amount);
          return {
              ...prev,
              balance: {
                  ...prev.balance,
                  [symbol]: newBalance
              }
          };
      });
  };

  const handleSecurityTrigger = (title?: string, message?: string) => {
      if(title && message) {
          setSecurityModalContent({ title, message });
      } else {
          // Reset to default if no custom message passed
          setSecurityModalContent({
            title: "Transfer Restricted",
            message: "For security reasons, new accounts cannot transfer to an external wallet or another Binance user with no previous transaction history. A minimum transaction of $50 is required to enable transfer and send."
          });
      }
      setIsSecurityModalOpen(true);
  };

  const handlePlaceOrder = (side: 'buy' | 'sell', amount: number) => {
    if (side === 'buy') {
        const cost = amount * activeTicker.price;
        if (user.balance.USDT >= cost) {
            setUser(prev => ({
                ...prev,
                balance: {
                    ...prev.balance,
                    USDT: prev.balance.USDT - cost,
                    [activeTicker.symbol]: (prev.balance[activeTicker.symbol] || 0) + amount
                }
            }));
            alert(`Successfully bought ${amount} ${activeTicker.symbol}`);
        } else {
            alert("Insufficient USDT balance");
        }
    } else {
        const currentHolding = user.balance[activeTicker.symbol] || 0;
        if (currentHolding >= amount) {
             setUser(prev => ({
                ...prev,
                balance: {
                    ...prev.balance,
                    USDT: prev.balance.USDT + (amount * activeTicker.price),
                    [activeTicker.symbol]: currentHolding - amount
                }
            }));
            alert(`Successfully sold ${amount} ${activeTicker.symbol}`);
        } else {
             alert(`Insufficient ${activeTicker.symbol} balance`);
        }
    }
  };

  const handleNavigateToTrade = (ticker: Ticker) => {
      setActiveTicker(ticker);
      setCurrentView(View.TRADE);
  };

  const renderContent = () => {
     switch(currentView) {
         case View.DASHBOARD:
             return <Dashboard user={user} tickers={tickers} onSelectTicker={(t) => { setActiveTicker(t); setCurrentView(View.TRADE); }} setView={setCurrentView} onWithdraw={() => handleSecurityTrigger()} onDeposit={() => setCurrentView(View.DEPOSIT)} />;
         case View.ASSETS:
             return <Assets user={user} tickers={tickers} onWithdraw={() => handleSecurityTrigger()} onDeposit={() => setCurrentView(View.DEPOSIT)} onSend={() => handleSecurityTrigger("Security Alert", "For security reasons, new accounts cannot transfer to an external wallet or another Binance user with no previous transaction history. A minimum transaction of $50 is required to enable transfer and send.")} onNavigateToTrade={handleNavigateToTrade} onDeductBalance={handleDeductBalance} />;
         case View.DEPOSIT:
             return <Deposit user={user} tickers={tickers} onDeductBalance={handleDeductBalance} />;
         case View.ORDERS:
             return <Orders />;
         case View.TRADE:
             return (
                <div className="h-[calc(100vh-64px)]">
                    <Trade ticker={activeTicker} user={user} onPlaceOrder={handlePlaceOrder} />
                </div>
             );
         case View.SETTINGS:
             return <Settings />;
         case View.ACCOUNT:
             return <Account user={user} />;
         case View.SUB_ACCOUNTS:
             return <Placeholder title="Sub Accounts" description="Manage your sub-accounts efficiently here." />;
         case View.REWARDS:
             return <Placeholder title="Rewards Hub" description="Complete tasks and earn crypto rewards." />;
         case View.REFERRAL:
             return <Placeholder title="Referral Program" description="Invite friends and earn commission on their trades." />;
         case View.EARN:
             return <Placeholder title="Binance Earn" description="Simple and secure ways to grow your crypto assets." />;
         case View.FUTURES:
             return <Placeholder title="Futures Trading" description="Trade crypto futures with up to 125x leverage." />;
         case View.SQUARE:
             return <Placeholder title="Binance Square" description="Join the discussion with the crypto community." />;
         case View.BUY_CRYPTO:
             // Note: In a full implementation we would use BuyCrypto.tsx here if available
             return <Placeholder title="Buy Crypto" description="Buy crypto via Credit/Debit card or Bank Transfer." />;
         case View.MORE:
             return <Placeholder title="More Services" description="Explore the full ecosystem of Binance products." />;
         default:
             return <Dashboard user={user} tickers={tickers} onSelectTicker={(t) => { setActiveTicker(t); setCurrentView(View.TRADE); }} setView={setCurrentView} onWithdraw={() => handleSecurityTrigger()} onDeposit={() => setCurrentView(View.DEPOSIT)} />;
     }
  };

  return (
    <div className="bg-binance-bg min-h-screen text-binance-textMain font-sans flex flex-col">
      <SecurityModal isOpen={isSecurityModalOpen} onClose={() => setIsSecurityModalOpen(false)} title={securityModalContent.title} message={securityModalContent.message} />
      {currentView === View.LOGIN ? (
        <Login onLogin={handleLogin} />
      ) : (
        <div className="flex h-screen overflow-hidden">
             <Header user={user} setView={setCurrentView} onLogout={handleLogout} />
             
             {/* Main Layout Container */}
             <div className="flex flex-1 pt-16">
                 {/* Sidebar visible on Dashboard and related account pages */}
                 {currentView !== View.TRADE && <Sidebar currentView={currentView} setView={setCurrentView} />}
                 
                 <main className="flex-1 overflow-y-auto bg-binance-bg relative">
                     {renderContent()}
                 </main>
             </div>
        </div>
      )}
    </div>
  );
}
