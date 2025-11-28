import React from 'react';
import { User, Ticker } from '../types';
import { PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import { Eye, EyeOff, Send, Download, History } from 'lucide-react';

interface WalletProps {
  user: User;
  tickers: Ticker[];
}

const Wallet: React.FC<WalletProps> = ({ user, tickers }) => {
  const [showBalance, setShowBalance] = React.useState(true);

  // Calculate estimated value in USDT
  const getUsdtValue = (amount: number, symbol: string) => {
    if (symbol === 'USDT') return amount;
    const ticker = tickers.find(t => t.symbol === symbol);
    return ticker ? amount * ticker.price : 0;
  };

  const totalBalance = 
    getUsdtValue(user.balance.USDT, 'USDT') +
    getUsdtValue(user.balance.BTC, 'BTC') +
    getUsdtValue(user.balance.ETH, 'ETH') +
    getUsdtValue(user.balance.BNB, 'BNB');

  const chartData = [
    { name: 'BTC', value: getUsdtValue(user.balance.BTC, 'BTC') },
    { name: 'ETH', value: getUsdtValue(user.balance.ETH, 'ETH') },
    { name: 'BNB', value: getUsdtValue(user.balance.BNB, 'BNB') },
    { name: 'USDT', value: user.balance.USDT },
  ].filter(d => d.value > 0);

  const COLORS = ['#F6465D', '#6366F1', '#FCD535', '#0ECB81'];

  return (
    <div className="min-h-screen bg-binance-darkbg p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-white mb-6">Overview</h1>
        
        <div className="grid lg:grid-cols-3 gap-6">
           {/* Total Balance Card */}
           <div className="lg:col-span-2 bg-binance-black p-6 rounded-xl border border-binance-gray/20">
              <div className="flex justify-between items-start mb-4">
                 <div>
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                       Estimated Balance
                       <button onClick={() => setShowBalance(!showBalance)}>
                          {showBalance ? <Eye size={16} /> : <EyeOff size={16} />}
                       </button>
                    </div>
                    <div className="text-3xl font-bold text-white flex items-baseline gap-2">
                       {showBalance ? totalBalance.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}) : '******'} 
                       <span className="text-sm font-normal text-gray-400">USDT</span>
                    </div>
                    <div className="text-sm text-gray-500 mt-1">
                        ≈ {showBalance ? (totalBalance / (tickers.find(t => t.symbol === 'BTC')?.price || 1)).toFixed(8) : '******'} BTC
                    </div>
                 </div>
                 <div className="flex gap-2">
                    <button className="bg-binance-yellow text-binance-black px-4 py-2 rounded font-medium text-sm hover:brightness-110">Deposit</button>
                    <button className="bg-binance-cardbg text-white px-4 py-2 rounded font-medium text-sm hover:bg-gray-700">Withdraw</button>
                 </div>
              </div>

              {/* Assets List */}
              <div className="mt-8">
                 <h3 className="text-lg font-bold text-white mb-4">My Assets</h3>
                 <div className="space-y-4">
                    {Object.entries(user.balance).map(([symbol, value], i) => {
                       const amount = value as number;
                       const usdtValue = getUsdtValue(amount, symbol);
                       if (usdtValue < 0.1) return null; // Hide dust
                       return (
                          <div key={symbol} className="flex items-center justify-between p-3 bg-binance-cardbg rounded-lg">
                             <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${symbol === 'BTC' ? 'bg-orange-500' : symbol === 'ETH' ? 'bg-blue-500' : symbol === 'BNB' ? 'bg-yellow-400 text-black' : 'bg-green-500'}`}>
                                   {symbol[0]}
                                </div>
                                <span className="font-bold text-white">{symbol}</span>
                             </div>
                             <div className="text-right">
                                <div className="text-white font-medium">{showBalance ? amount.toFixed(4) : '****'}</div>
                                <div className="text-gray-500 text-xs">≈ ${showBalance ? usdtValue.toFixed(2) : '****'}</div>
                             </div>
                          </div>
                       )
                    })}
                 </div>
              </div>
           </div>

           {/* Allocation Chart */}
           <div className="bg-binance-black p-6 rounded-xl border border-binance-gray/20 flex flex-col items-center justify-center">
              <h3 className="text-white font-bold w-full mb-4">Asset Allocation</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                            stroke="none"
                        >
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <RechartsTooltip 
                             contentStyle={{backgroundColor: '#1E2329', border: '1px solid #474D57', borderRadius: '4px'}}
                             itemStyle={{color: '#EAECEF'}}
                        />
                    </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="w-full space-y-2 mt-4">
                  {chartData.map((entry, index) => (
                      <div key={entry.name} className="flex justify-between text-xs text-gray-300">
                          <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[index % COLORS.length]}}></div>
                              {entry.name}
                          </div>
                          <div>{((entry.value / totalBalance) * 100).toFixed(1)}%</div>
                      </div>
                  ))}
              </div>
           </div>
        </div>

        {/* Recent Transactions Mock */}
        <div className="mt-8 bg-binance-black p-6 rounded-xl border border-binance-gray/20">
           <h3 className="text-white font-bold mb-4">Recent Transactions</h3>
           <div className="overflow-x-auto">
               <table className="w-full text-sm text-left text-gray-400">
                  <thead className="text-xs uppercase bg-binance-cardbg text-gray-400">
                     <tr>
                        <th className="px-6 py-3 rounded-l-lg">Time</th>
                        <th className="px-6 py-3">Type</th>
                        <th className="px-6 py-3">Asset</th>
                        <th className="px-6 py-3">Amount</th>
                        <th className="px-6 py-3 rounded-r-lg">Status</th>
                     </tr>
                  </thead>
                  <tbody>
                     <tr className="border-b border-binance-gray/10 hover:bg-binance-cardbg/50">
                        <td className="px-6 py-4">2023-10-24 14:20</td>
                        <td className="px-6 py-4 text-binance-green">Deposit</td>
                        <td className="px-6 py-4">USDT</td>
                        <td className="px-6 py-4">1,000.00</td>
                        <td className="px-6 py-4 text-binance-green">Completed</td>
                     </tr>
                     <tr className="border-b border-binance-gray/10 hover:bg-binance-cardbg/50">
                        <td className="px-6 py-4">2023-10-23 09:15</td>
                        <td className="px-6 py-4 text-binance-red">Buy BTC</td>
                        <td className="px-6 py-4">BTC</td>
                        <td className="px-6 py-4">0.0245</td>
                        <td className="px-6 py-4 text-binance-green">Completed</td>
                     </tr>
                  </tbody>
               </table>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Wallet;