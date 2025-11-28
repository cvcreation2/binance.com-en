import React, { useEffect, useState } from 'react';
import { Ticker } from '../types';
import { getGeneralMarketNews } from '../services/geminiService';
import { TrendingUp, Activity, Globe, ArrowRight } from 'lucide-react';

interface HomeProps {
  tickers: Ticker[];
  onSelectTicker: (ticker: Ticker) => void;
}

const Home: React.FC<HomeProps> = ({ tickers, onSelectTicker }) => {
  const [headlines, setHeadlines] = useState<string[]>([]);

  useEffect(() => {
    getGeneralMarketNews().then(setHeadlines);
  }, []);

  return (
    <div className="min-h-screen bg-binance-darkbg text-gray-100 pb-12">
      
      {/* Hero Section */}
      <div className="bg-binance-black py-16 px-6 sm:px-12 border-b border-binance-gray/20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
             <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white leading-tight">
                Buy, trade, and hold <br />
                <span className="text-binance-yellow">350+ cryptocurrencies</span>
             </h1>
             <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-binance-yellow text-binance-black font-semibold px-8 py-3 rounded hover:brightness-110 transition-all flex items-center justify-center gap-2">
                   Sign Up With Email 
                </button>
                <button className="bg-binance-cardbg text-white font-semibold px-8 py-3 rounded hover:bg-gray-700 transition-all">
                   View Market
                </button>
             </div>
             
             {/* Gemini News Ticker */}
             <div className="mt-8 bg-binance-cardbg/50 border border-binance-gray/30 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
                   <Globe size={14} className="text-blue-400" />
                   Crypto News Flash (Gemini AI)
                </div>
                <div className="space-y-2">
                   {headlines.length > 0 ? headlines.map((news, i) => (
                      <p key={i} className="text-sm text-gray-200 truncate hover:text-binance-yellow cursor-pointer flex items-center gap-2">
                         <span className="w-1.5 h-1.5 rounded-full bg-binance-yellow flex-shrink-0"></span>
                         {news}
                      </p>
                   )) : (
                     <div className="animate-pulse flex flex-col gap-2">
                        <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                        <div className="h-4 bg-gray-700 rounded w-1/2"></div>
                     </div>
                   )}
                </div>
             </div>
          </div>
          
          <div className="hidden md:block relative">
             {/* Abstract visual */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-binance-yellow/20 rounded-full blur-[80px]"></div>
             <div className="relative z-10 bg-binance-cardbg border border-binance-gray/30 rounded-xl p-6 shadow-2xl">
                 <div className="flex justify-between items-center mb-6">
                    <span className="font-bold">Popular Pairs</span>
                    <span className="text-binance-yellow text-sm cursor-pointer hover:underline">View All</span>
                 </div>
                 <div className="space-y-4">
                    {tickers.slice(0, 4).map(t => (
                       <div key={t.symbol} onClick={() => onSelectTicker(t)} className="flex items-center justify-between cursor-pointer group">
                          <div className="flex items-center gap-3">
                             <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold">
                                {t.symbol[0]}
                             </div>
                             <span className="font-medium group-hover:text-binance-yellow transition-colors">{t.symbol}</span>
                             <span className="text-xs text-gray-500">Vol {Math.floor(t.volume / 1000)}K</span>
                          </div>
                          <div className="text-right">
                             <div className="font-mono">${t.price.toFixed(2)}</div>
                             <div className={`text-xs ${t.change24h >= 0 ? 'text-binance-green' : 'text-binance-red'}`}>
                                {t.change24h > 0 ? '+' : ''}{t.change24h.toFixed(2)}%
                             </div>
                          </div>
                       </div>
                    ))}
                 </div>
             </div>
          </div>
        </div>
      </div>

      {/* Market Table Section */}
      <div className="max-w-7xl mx-auto px-6 mt-12">
         <h2 className="text-2xl font-bold mb-6">Market Trends</h2>
         <div className="bg-binance-black border border-binance-gray/20 rounded-lg overflow-hidden">
            <div className="grid grid-cols-4 sm:grid-cols-5 p-4 text-sm text-gray-500 border-b border-binance-gray/20">
               <div className="col-span-1">Name</div>
               <div className="col-span-1 text-right">Price</div>
               <div className="col-span-1 text-right">24h Change</div>
               <div className="col-span-1 text-right hidden sm:block">24h Volume</div>
               <div className="col-span-1 text-right">Action</div>
            </div>
            {tickers.map(ticker => (
               <div key={ticker.symbol} className="grid grid-cols-4 sm:grid-cols-5 p-4 items-center hover:bg-binance-cardbg transition-colors border-b border-binance-gray/10 last:border-0">
                  <div className="flex items-center gap-3 font-medium">
                     <span className="text-gray-400 text-xs hidden sm:inline">★</span>
                     {ticker.symbol} 
                     <span className="text-gray-500 text-xs font-normal">/ USDT</span>
                  </div>
                  <div className="text-right font-mono">${ticker.price.toFixed(2)}</div>
                  <div className={`text-right font-medium ${ticker.change24h >= 0 ? 'text-binance-green' : 'text-binance-red'}`}>
                     {ticker.change24h > 0 ? '+' : ''}{ticker.change24h.toFixed(2)}%
                  </div>
                  <div className="text-right text-gray-400 hidden sm:block">{ticker.volume.toLocaleString()}</div>
                  <div className="text-right">
                     <button 
                        onClick={() => onSelectTicker(ticker)}
                        className="text-binance-yellow hover:text-white text-sm font-medium"
                     >
                        Trade
                     </button>
                  </div>
               </div>
            ))}
         </div>
         
         <div className="mt-8 text-center">
            <button className="text-gray-400 hover:text-binance-yellow flex items-center gap-1 mx-auto">
               View All Markets <ArrowRight size={16}/>
            </button>
         </div>
      </div>
    </div>
  );
};

export default Home;
