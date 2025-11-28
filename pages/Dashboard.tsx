
import React from 'react';
import { User, Ticker, View, DashboardProps } from '../types';
import { Eye, CheckCircle, Clock, ArrowRight, ArrowDown, ArrowUp, RefreshCcw, Wallet } from 'lucide-react';

const Dashboard: React.FC<DashboardProps> = ({ user, tickers, onSelectTicker, setView, onWithdraw, onDeposit }) => {
  const btcTicker = tickers.find(t => t.symbol === 'BTC');
  const btcPrice = btcTicker ? btcTicker.price : 64000;

  // Calculate estimated total
  const totalUsd = Object.entries(user.balance).reduce((acc, [symbol, val]) => {
     const amount = val as number;
     if (symbol === 'USDT') return acc + amount;
     const t = tickers.find(tick => tick.symbol === symbol);
     return acc + (amount * (t ? t.price : 0));
  }, 0);

  const totalBtc = totalUsd / btcPrice;

  return (
    <div className="max-w-6xl mx-auto space-y-6 p-8 animate-fade-in">
      
      {/* Profile Header */}
      <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-100 to-yellow-500 rounded-full flex items-center justify-center text-2xl font-bold text-yellow-800 uppercase">
                  {user.username.charAt(0)}
              </div>
              <div>
                  <h1 className="text-xl font-bold text-binance-textMain">{user.username}</h1> 
                  <div className="flex gap-2 mt-1">
                      <span className="bg-binance-line/50 px-2 py-0.5 rounded text-xs text-binance-textSub flex items-center gap-1">User ID: 956263808</span>
                      <span className="text-xs text-binance-textSub bg-binance-line/50 px-2 py-0.5 rounded cursor-pointer hover:text-white">Regular User &gt;</span>
                  </div>
              </div>
          </div>
      </div>

      {/* Balance & Transactions Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Estimated Balance */}
          <div className="lg:col-span-2 bg-binance-card p-6 rounded-lg border border-binance-line">
              <div className="flex justify-between items-start mb-4">
                  <h3 className="text-binance-textMain font-medium flex items-center gap-2">
                    Estimated Balance <Eye size={16} className="text-binance-textSub cursor-pointer hover:text-white"/>
                  </h3>
                  <div className="space-x-2">
                      <button onClick={onDeposit} className="bg-binance-line hover:bg-binance-line/80 px-4 py-1.5 rounded text-sm text-white transition">Deposit</button>
                      <button onClick={onWithdraw} className="bg-binance-line hover:bg-binance-line/80 px-4 py-1.5 rounded text-sm text-white transition">Withdraw</button>
                      <button onClick={onWithdraw} className="bg-binance-line hover:bg-binance-line/80 px-4 py-1.5 rounded text-sm text-white transition">Transfer</button>
                  </div>
              </div>
              <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-white">{totalBtc.toFixed(8)}</span>
                  <span className="text-binance-textSub">BTC</span>
              </div>
              <div className="text-binance-textSub text-sm mt-1">≈ ${totalUsd.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
              <div className="text-binance-textSub text-xs mt-2">Today's PnL <span className="text-binance-green">+ $12.45 (0.02%)</span></div>
          </div>

          {/* Recent Transactions Mock */}
          <div className="lg:col-span-1 bg-binance-card p-6 rounded-lg border border-binance-line flex flex-col">
              <h3 className="text-white font-medium mb-4">Recent Transactions</h3>
              <div className="flex-1 space-y-4 overflow-y-auto max-h-40 pr-2">
                  <div className="flex justify-between items-center text-sm cursor-pointer hover:bg-binance-line/20 p-1 rounded">
                      <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded bg-binance-line flex items-center justify-center text-binance-green"><ArrowDown size={14}/></div>
                          <div><div className="text-white">Deposit USDT</div><div className="text-xs text-binance-textSub">1h ago</div></div>
                      </div>
                      <div className="text-right"><div className="text-binance-green">+500.00</div><div className="text-xs text-binance-textSub">Completed</div></div>
                  </div>
                  <div className="flex justify-between items-center text-sm cursor-pointer hover:bg-binance-line/20 p-1 rounded">
                      <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded bg-binance-line flex items-center justify-center text-white"><ArrowUp size={14}/></div>
                          <div><div className="text-white">Withdraw XMR</div><div className="text-xs text-binance-textSub">3h ago</div></div>
                      </div>
                      <div className="text-right"><div className="text-white">-2.50</div><div className="text-xs text-binance-textSub">Completed</div></div>
                  </div>
                  <div className="flex justify-between items-center text-sm cursor-pointer hover:bg-binance-line/20 p-1 rounded">
                      <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded bg-binance-line flex items-center justify-center text-binance-primary"><RefreshCcw size={14}/></div>
                          <div><div className="text-white">Buy BTC</div><div className="text-xs text-binance-textSub">6h ago</div></div>
                      </div>
                      <div className="text-right"><div className="text-white">+0.0045</div><div className="text-xs text-binance-textSub">Spot Trade</div></div>
                  </div>
              </div>
          </div>
      </div>

      {/* Get Started Section */}
      <div>
          <h2 className="text-lg font-medium text-white mb-4">Get Started</h2>
          <div className="relative flex flex-col md:flex-row justify-between gap-4">
               {/* Line decorative */}
              <div className="hidden md:block absolute top-3 left-0 w-full h-px bg-binance-line z-0"></div>
              
              <div className="relative z-10 flex-1 bg-binance-card p-6 rounded-lg border border-binance-line flex flex-col justify-between h-48 hover:border-binance-textSub/50 transition-colors cursor-pointer">
                  <div className="absolute -top-3 left-0 md:left-6 bg-binance-line text-xs w-6 h-6 rounded-full flex items-center justify-center text-binance-textSub">1</div>
                  <h3 className="text-white font-medium text-lg">Verify Account</h3>
                  <div className="flex items-center text-binance-green text-sm font-medium">
                      <CheckCircle size={16} className="mr-1" />
                      Completed
                  </div>
              </div>

              <div className="relative z-10 flex-[1.5] bg-binance-card p-6 rounded-lg border border-binance-primary/50 flex flex-col justify-between h-48">
                  <div className="absolute -top-3 left-0 md:left-6 bg-binance-primary text-black text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center ring-4 ring-binance-bg">2</div>
                  <div className="flex justify-between items-start">
                      <h3 className="text-white font-medium text-lg max-w-[200px]">Complete a Deposit to Start Your Trading Journey</h3>
                      <div className="w-20 h-20 bg-gradient-to-tr from-yellow-600 to-transparent rounded-full opacity-50 flex items-center justify-center">
                          <Wallet size={40} className="text-binance-primary" />
                      </div>
                  </div>
                  <button onClick={onDeposit} className="w-24 bg-binance-primary hover:bg-binance-primaryHover text-black text-sm font-medium py-1.5 rounded transition-colors">Deposit</button>
              </div>

              <div className="relative z-10 flex-1 bg-binance-card p-6 rounded-lg border border-binance-line flex flex-col justify-between h-48 hover:border-binance-textSub/50 transition-colors cursor-pointer" onClick={() => setView(View.TRADE)}>
                  <div className="absolute -top-3 left-0 md:left-6 bg-binance-line text-xs w-6 h-6 rounded-full flex items-center justify-center text-binance-textSub">3</div>
                  <h3 className="text-white font-medium text-lg">Trade</h3>
                  <div className="flex items-center text-binance-textSub text-sm">
                      <Clock size={16} className="mr-1" />
                      Pending
                  </div>
              </div>
          </div>
      </div>

      {/* Markets List */}
      <div className="bg-binance-card border border-binance-line rounded-lg overflow-hidden">
          <div className="p-4 border-b border-binance-line flex justify-between items-center">
              <div className="flex gap-6 text-sm font-medium">
                  <span className="text-2xl font-semibold text-white mr-4">Markets</span>
                  <span className="text-binance-primary border-b-2 border-binance-primary py-2 cursor-pointer">Hot</span>
                  <span className="text-binance-textSub hover:text-binance-textMain py-2 cursor-pointer transition-colors">Favorites</span>
              </div>
              <span className="text-xs text-binance-textSub cursor-pointer hover:text-white flex items-center gap-1">More <ArrowRight size={12}/></span>
          </div>
          <table className="w-full text-left text-sm">
              <thead className="text-binance-textSub text-xs">
                  <tr>
                      <th className="px-6 py-3 font-normal">Coin</th>
                      <th className="px-6 py-3 font-normal">Coin Price</th>
                      <th className="px-6 py-3 font-normal">24H Change</th>
                      <th className="px-6 py-3 font-normal text-right">Trade</th>
                  </tr>
              </thead>
              <tbody className="divide-y divide-binance-line">
                {tickers.slice(0, 5).map(ticker => {
                   const isPos = ticker.change24h >= 0;
                   return (
                    <tr key={ticker.symbol} className="hover:bg-binance-line/30 transition group">
                      <td className="px-6 py-4 font-bold text-white flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-binance-line flex items-center justify-center text-xs text-gray-400">{ticker.symbol[0]}</span>
                        {ticker.symbol}
                      </td>
                      <td className="px-6 py-4 font-medium">${ticker.price.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                      <td className={`px-6 py-4 ${isPos ? 'text-binance-green' : 'text-binance-red'}`}>
                        {isPos ? '+' : ''}{ticker.change24h.toFixed(2)}%
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => onSelectTicker(ticker)}
                          className="text-binance-primary hover:text-binance-primaryHover text-sm font-medium cursor-pointer"
                        >
                          Trade
                        </button>
                      </td>
                    </tr>
                   );
                })}
              </tbody>
          </table>
      </div>
    </div>
  );
};

export default Dashboard;
