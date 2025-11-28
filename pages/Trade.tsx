import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { ArrowUp, ArrowDown, Star, Clock, Activity, MessageSquare } from 'lucide-react';
import { Ticker, User } from '../types';
import { getMarketAnalysis } from '../services/geminiService';

interface TradeProps {
  ticker: Ticker;
  user: User;
  onPlaceOrder: (side: 'buy' | 'sell', amount: number) => void;
}

// Generate some initial dummy chart data
const generateChartData = (basePrice: number) => {
  let data = [];
  let price = basePrice;
  for (let i = 0; i < 100; i++) {
    price = price * (1 + (Math.random() - 0.5) * 0.02);
    data.push({
      time: i,
      price: price
    });
  }
  return data;
};

const Trade: React.FC<TradeProps> = ({ ticker, user, onPlaceOrder }) => {
  const [chartData, setChartData] = useState(generateChartData(ticker.price));
  const [orderAmount, setOrderAmount] = useState('');
  const [orderType, setOrderType] = useState<'limit' | 'market'>('limit');
  const [limitPrice, setLimitPrice] = useState(ticker.price.toString());
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Live Chart Update Effect
  useEffect(() => {
    const interval = setInterval(() => {
      setChartData(prev => {
        const lastPrice = prev[prev.length - 1].price;
        const newPrice = lastPrice * (1 + (Math.random() - 0.5) * 0.005);
        const newData = [...prev.slice(1), { time: prev[prev.length - 1].time + 1, price: newPrice }];
        return newData;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Sync limit price with ticker if market moves wildly (optional UX)
  useEffect(() => {
      // Don't auto-update if user is typing, simplied for demo
  }, [ticker.price]);

  const handleAnalysis = async () => {
    setIsAnalyzing(true);
    const result = await getMarketAnalysis(ticker);
    setAiAnalysis(result);
    setIsAnalyzing(false);
  };

  const currentPrice = chartData[chartData.length - 1].price;
  const isPositive = ticker.change24h >= 0;

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)] overflow-hidden bg-binance-darkbg text-gray-200">
      
      {/* LEFT COLUMN: Chart & Ticker Info */}
      <div className="flex-1 flex flex-col min-w-0 border-r border-binance-gray/30">
        
        {/* Ticker Header */}
        <div className="h-16 border-b border-binance-gray/30 flex items-center px-4 justify-between bg-binance-black">
          <div className="flex items-center gap-6">
            <div>
              <h1 className="text-lg font-bold text-white flex items-center gap-2">
                {ticker.symbol}/USDT 
                <span className="text-xs font-normal text-binance-yellow bg-binance-yellow/10 px-1 rounded">10x</span>
              </h1>
              <span className="text-xs text-gray-400 underline decoration-dotted cursor-pointer">Bitcoin Price</span>
            </div>
            <div>
              <div className={`text-lg font-medium ${isPositive ? 'text-binance-green' : 'text-binance-red'}`}>
                {currentPrice.toFixed(2)}
              </div>
              <div className="text-xs text-gray-400">≈ ${currentPrice.toFixed(2)}</div>
            </div>
            <div className="hidden sm:block">
              <div className="text-xs text-gray-400">24h Change</div>
              <div className={`text-xs ${isPositive ? 'text-binance-green' : 'text-binance-red'}`}>
                {ticker.change24h > 0 ? '+' : ''}{ticker.change24h.toFixed(2)}%
              </div>
            </div>
            <div className="hidden sm:block">
              <div className="text-xs text-gray-400">24h High</div>
              <div className="text-xs text-gray-200">{ticker.high.toLocaleString()}</div>
            </div>
            <div className="hidden sm:block">
              <div className="text-xs text-gray-400">24h Low</div>
              <div className="text-xs text-gray-200">{ticker.low.toLocaleString()}</div>
            </div>
            <div className="hidden sm:block">
              <div className="text-xs text-gray-400">24h Vol(BTC)</div>
              <div className="text-xs text-gray-200">{ticker.volume.toLocaleString()}</div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
             <button 
                onClick={handleAnalysis}
                className="flex items-center gap-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-3 py-1.5 rounded text-xs font-bold transition-all"
             >
                {isAnalyzing ? <Activity className="animate-spin" size={14}/> : <Star size={14} fill="white" />}
                Gemini Insight
             </button>
          </div>
        </div>

        {/* Chart Area */}
        <div className="flex-1 relative bg-binance-black p-2">
            <div className="absolute top-4 left-4 z-10 flex gap-2">
                <span className="text-xs text-gray-400 cursor-pointer hover:text-binance-yellow">Time</span>
                <span className="text-xs font-bold text-gray-200 cursor-pointer">15m</span>
                <span className="text-xs text-gray-400 cursor-pointer hover:text-binance-yellow">1H</span>
                <span className="text-xs text-gray-400 cursor-pointer hover:text-binance-yellow">4H</span>
                <span className="text-xs text-gray-400 cursor-pointer hover:text-binance-yellow">1D</span>
                <span className="text-xs text-gray-400 cursor-pointer hover:text-binance-yellow">1W</span>
            </div>
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                    <defs>
                        <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={isPositive ? "#0ECB81" : "#F6465D"} stopOpacity={0.1}/>
                        <stop offset="95%" stopColor={isPositive ? "#0ECB81" : "#F6465D"} stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2B3139" vertical={false} />
                    <XAxis dataKey="time" hide />
                    <YAxis 
                        orientation="right" 
                        domain={['auto', 'auto']} 
                        tick={{fill: '#848E9C', fontSize: 11}} 
                        axisLine={false}
                        tickLine={false}
                    />
                    <Tooltip 
                        contentStyle={{backgroundColor: '#1E2329', border: '1px solid #474D57', borderRadius: '4px'}}
                        itemStyle={{color: '#EAECEF'}}
                        labelStyle={{display: 'none'}}
                        formatter={(value: number) => [value.toFixed(2), 'Price']}
                    />
                    <Area 
                        type="monotone" 
                        dataKey="price" 
                        stroke={isPositive ? "#0ECB81" : "#F6465D"} 
                        fillOpacity={1} 
                        fill="url(#colorPrice)" 
                        strokeWidth={2}
                    />
                </AreaChart>
            </ResponsiveContainer>
            
            {/* Gemini AI Overlay */}
            {aiAnalysis && (
                <div className="absolute top-16 right-16 max-w-sm bg-binance-cardbg/95 backdrop-blur border border-binance-yellow/50 p-4 rounded-lg shadow-xl animate-fade-in z-20">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="text-binance-yellow font-bold text-sm flex items-center gap-2">
                           <MessageSquare size={14}/> Gemini Market Analysis
                        </h3>
                        <button onClick={() => setAiAnalysis(null)} className="text-gray-400 hover:text-white">×</button>
                    </div>
                    <p className="text-xs leading-relaxed text-gray-200">{aiAnalysis}</p>
                </div>
            )}
        </div>
      </div>

      {/* RIGHT COLUMN: Orderbook & Trading Form */}
      <div className="w-full lg:w-[320px] flex flex-col bg-binance-black border-l border-binance-gray/30">
        
        {/* Order Book (Mock) */}
        <div className="flex-1 flex flex-col min-h-0">
          <div className="p-3 border-b border-binance-gray/30">
             <h3 className="text-sm font-semibold text-gray-200">Order Book</h3>
          </div>
          <div className="flex-1 overflow-y-auto px-2 py-1 text-xs">
             <div className="grid grid-cols-3 mb-1 text-gray-500 font-medium">
                <div className="text-left">Price(USDT)</div>
                <div className="text-right">Amount(BTC)</div>
                <div className="text-right">Total</div>
             </div>
             {/* Sells */}
             {[...Array(12)].map((_, i) => {
                 const p = currentPrice + (12 - i) * 25 + Math.random() * 10;
                 return (
                    <div key={`sell-${i}`} className="grid grid-cols-3 hover:bg-binance-cardbg cursor-pointer py-0.5">
                       <div className="text-binance-red text-left">{p.toFixed(2)}</div>
                       <div className="text-gray-300 text-right">{(Math.random()).toFixed(4)}</div>
                       <div className="text-gray-300 text-right">{(p * Math.random()).toFixed(2)}</div>
                    </div>
                 )
             })}
             
             <div className="py-2 my-1 border-y border-binance-gray/10 flex items-center justify-center gap-2">
                <span className={`text-lg font-bold ${isPositive ? 'text-binance-green' : 'text-binance-red'}`}>
                    {currentPrice.toFixed(2)}
                </span>
                <ArrowUp size={12} className={isPositive ? 'text-binance-green' : 'text-binance-red'}/>
             </div>

             {/* Buys */}
             {[...Array(12)].map((_, i) => {
                 const p = currentPrice - (i + 1) * 25 - Math.random() * 10;
                 return (
                    <div key={`buy-${i}`} className="grid grid-cols-3 hover:bg-binance-cardbg cursor-pointer py-0.5">
                       <div className="text-binance-green text-left">{p.toFixed(2)}</div>
                       <div className="text-gray-300 text-right">{(Math.random()).toFixed(4)}</div>
                       <div className="text-gray-300 text-right">{(p * Math.random()).toFixed(2)}</div>
                    </div>
                 )
             })}
          </div>
        </div>

        {/* Trading Form */}
        <div className="h-[340px] border-t border-binance-gray/30 p-4 bg-binance-black">
           <div className="flex gap-4 mb-4">
              <button 
                className={`flex-1 py-2 text-sm font-semibold rounded ${orderType === 'limit' ? 'bg-binance-cardbg text-white' : 'text-gray-400 hover:text-white'}`}
                onClick={() => setOrderType('limit')}
              >
                Limit
              </button>
              <button 
                className={`flex-1 py-2 text-sm font-semibold rounded ${orderType === 'market' ? 'bg-binance-cardbg text-white' : 'text-gray-400 hover:text-white'}`}
                onClick={() => setOrderType('market')}
              >
                Market
              </button>
           </div>
           
           <div className="space-y-3">
              {orderType === 'limit' && (
                <div className="bg-binance-cardbg rounded px-3 py-2 flex items-center justify-between">
                    <span className="text-gray-400 text-xs">Price</span>
                    <input 
                        type="number" 
                        value={limitPrice} 
                        onChange={(e) => setLimitPrice(e.target.value)}
                        className="bg-transparent text-right text-sm text-white focus:outline-none w-24" 
                    />
                    <span className="text-gray-400 text-xs ml-2">USDT</span>
                </div>
              )}
              
              <div className="bg-binance-cardbg rounded px-3 py-2 flex items-center justify-between">
                  <span className="text-gray-400 text-xs">Amount</span>
                  <input 
                    type="number" 
                    placeholder="Amount" 
                    value={orderAmount}
                    onChange={(e) => setOrderAmount(e.target.value)}
                    className="bg-transparent text-right text-sm text-white focus:outline-none w-24"
                  />
                  <span className="text-gray-400 text-xs ml-2">{ticker.symbol}</span>
              </div>

              <div className="flex justify-between text-xs text-gray-400 mt-1">
                 <span>Avail:</span>
                 <span>{user.balance.USDT.toFixed(2)} USDT</span>
              </div>

              <div className="pt-2 flex gap-3">
                 <button 
                    className="flex-1 bg-binance-green hover:brightness-110 text-white font-semibold py-3 rounded text-sm transition-all"
                    onClick={() => onPlaceOrder('buy', Number(orderAmount))}
                 >
                    Buy {ticker.symbol}
                 </button>
                 <button 
                    className="flex-1 bg-binance-red hover:brightness-110 text-white font-semibold py-3 rounded text-sm transition-all"
                    onClick={() => onPlaceOrder('sell', Number(orderAmount))}
                 >
                    Sell {ticker.symbol}
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Trade;
