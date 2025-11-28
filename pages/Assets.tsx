
import React, { useState } from 'react';
import { User, Ticker, AssetsProps } from '../types';
import { 
  Upload, // For Send
  Download, // For Receive
  ArrowRightLeft, // For Transfer
  MoreHorizontal, 
  Copy, 
  ScanLine, 
  Search, 
  Maximize, 
  X,
  ChevronDown,
  CheckCircle,
  AlertTriangle,
  FileText,
  ChevronRight,
  HelpCircle,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

const Assets: React.FC<AssetsProps> = ({ user, tickers, onWithdraw, onDeposit, onSend, onNavigateToTrade, onDeductBalance }) => {
  const [showSendModal, setShowSendModal] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  
  // Search & Help States
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [activeArticle, setActiveArticle] = useState<number | null>(null);

  // Send Modal States
  const [sendAddress, setSendAddress] = useState('');
  const [sendAmount, setSendAmount] = useState('');
  const [selectedAsset, setSelectedAsset] = useState('USDT');
  const [selectedNetwork, setSelectedNetwork] = useState('');
  
  // OTP State
  const [otpCode, setOtpCode] = useState('');

  // Calculate Total Estimated Balance in USD
  const totalUsd = Object.entries(user.balance).reduce((acc, [symbol, val]) => {
     const amount = val as number;
     if (symbol === 'USDT') return acc + amount;
     const t = tickers.find(tick => tick.symbol === symbol);
     return acc + (amount * (t ? t.price : 0));
  }, 0);

  // Help Articles Data
  const helpArticles = [
    {
      id: 1,
      title: "Why are my withdrawals or transfers restricted?",
      content: "To ensure the security of the Binance ecosystem and prevent fraudulent activities, new accounts are temporarily restricted from making external transfers or withdrawals. This security measure is in place to verify the legitimacy of the account holder. To unlock full transfer, send, and withdrawal capabilities, users are required to receive a minimum deposit of $50 from a verified Binance user or an external wallet. Once this deposit is confirmed on the blockchain, the restriction is automatically lifted, and your account will be fully activated for all transactions."
    },
    {
      id: 2,
      title: "How to verify account and enable P2P?",
      content: "Accessing Peer-to-Peer (P2P) trading and linking bank accounts requires completing the Identity Verification process. Go to Account > Verification to upload your ID. After verification, navigate to the Account Settings to link a valid bank account. Note that for security reasons, even verified accounts must maintain a minimum transaction history or an initial deposit of at least $50 to initiate P2P sell orders or withdrawals. This ensures that the platform remains safe for all buyers and sellers."
    },
    {
      id: 3,
      title: "Security Checks and Transaction Times",
      content: "If you have recently attempted a transaction and receive a 'Security Check' notification, please be patient. All first-time transfers and large withdrawals undergo a mandatory 24-hour security review to protect your funds. During this period, you may not be able to cancel the transaction. To prevent delays in future transactions, ensure your account is fully verified and that you maintain a healthy deposit history (minimum $50). You will be notified via email and in-app notification once the security check is complete and the transfer is confirmed."
    }
  ];

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);
    
    const keywords = ['send', 'receive', 'pay', 'transfer', 'withdraw'];
    if (keywords.some(k => query.includes(k))) {
      setShowSearchResults(true);
    } else {
      setShowSearchResults(false);
    }
  };

  const openArticle = (id: number) => {
    setActiveArticle(id);
    setShowHelpModal(true);
    setShowSearchResults(false);
    setSearchQuery('');
  };

  // Handle the internal "Send" flow
  const handleSendClick = () => {
    setShowSendModal(true);
    setSendAddress('');
    setSendAmount('');
    setSelectedAsset('USDT');
    setSelectedNetwork('');
  };

  const confirmSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedNetwork) {
        alert("Please select a network");
        return;
    }
    if (Number(sendAmount) > user.balance[selectedAsset]) {
        alert(`Insufficient ${selectedAsset} balance.`);
        return;
    }
    // Instead of success immediately, show OTP
    setShowSendModal(false);
    setShowOtpModal(true);
    setOtpCode('');
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Verification passed
    setShowOtpModal(false);
    // Deduct Balance
    onDeductBalance(selectedAsset, Number(sendAmount));
    setShowSuccessModal(true);
  };

  // Mock networks based on asset
  const getNetworks = (asset: string) => {
      switch(asset) {
          case 'USDT': return ['TRX (TRC20)', 'ETH (ERC20)', 'BSC (BEP20)', 'SOL'];
          case 'BTC': return ['BTC (Bitcoin)', 'BSC (BEP20)', 'SegWit'];
          case 'ETH': return ['ETH (ERC20)', 'BSC (BEP20)', 'Arbitrum One'];
          default: return ['BSC (BEP20)', 'ETH (ERC20)'];
      }
  };

  const currentDate = new Date().toLocaleString('en-US', { 
    year: 'numeric', month: '2-digit', day: '2-digit', 
    hour: '2-digit', minute: '2-digit', hour12: false 
  }).replace(',', '');

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white sm:bg-binance-bg sm:max-w-6xl sm:p-8 animate-fade-in text-black sm:text-binance-textMain">
      
      {/* Mobile-style Container */}
      <div className="bg-binance-bg sm:bg-binance-card rounded-3xl p-6 sm:p-8 border border-binance-line shadow-2xl relative overflow-hidden max-w-md mx-auto min-h-[600px]">
        
        {/* Header Section */}
        <div className="flex items-center justify-between mb-6">
           <div className="w-10 h-10 bg-binance-primary rounded-full flex items-center justify-center overflow-hidden">
              <img src="https://public.bnbstatic.com/image/cms/content/body/202010/894e91022dba35c179d67576551b9e07.png" alt="User" className="w-6 h-6" />
           </div>
           
           <div className="flex bg-binance-line/50 rounded-lg p-1">
              <button className="px-4 py-1.5 bg-binance-bg rounded text-sm font-medium text-white shadow-sm">Exchange</button>
              <button className="px-4 py-1.5 text-sm font-medium text-binance-textSub hover:text-white">Web3</button>
           </div>

           <div className="flex gap-4 text-binance-textSub relative">
              <Maximize size={20} className="cursor-pointer hover:text-white"/>
              <div className="relative">
                <Search size={20} className="cursor-pointer hover:text-white" onClick={() => setShowSearchResults(!showSearchResults)}/>
              </div>
           </div>
        </div>

        {/* Search Bar Overlay */}
        {(showSearchResults || searchQuery) && (
            <div className="absolute top-16 left-0 w-full z-20 px-6">
                <div className="bg-binance-card border border-binance-line rounded-lg shadow-xl overflow-hidden">
                    <div className="p-3 border-b border-binance-line flex items-center gap-2">
                        <Search size={16} className="text-binance-textSub"/>
                        <input 
                            type="text" 
                            autoFocus
                            placeholder="Search send, receive, transfer..." 
                            className="bg-transparent text-white text-sm w-full focus:outline-none"
                            value={searchQuery}
                            onChange={handleSearch}
                        />
                        <X size={16} className="text-binance-textSub cursor-pointer" onClick={() => {setSearchQuery(''); setShowSearchResults(false);}}/>
                    </div>
                    {showSearchResults && (
                        <div className="bg-binance-bg/95 backdrop-blur-sm max-h-60 overflow-y-auto">
                            <div className="p-2 text-xs font-bold text-binance-textSub uppercase">Help Center</div>
                            {helpArticles.map(article => (
                                <div 
                                    key={article.id} 
                                    onClick={() => openArticle(article.id)}
                                    className="p-3 hover:bg-binance-line/50 cursor-pointer border-b border-binance-line/30 flex items-start gap-3"
                                >
                                    <FileText size={18} className="text-binance-primary mt-0.5"/>
                                    <div>
                                        <div className="text-sm text-white font-medium">{article.title}</div>
                                        <div className="text-xs text-binance-textSub line-clamp-1">{article.content}</div>
                                    </div>
                                    <ChevronRight size={16} className="text-binance-textSub ml-auto"/>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        )}

        {/* Wallet Info */}
        <div className="mb-8">
           <div className="flex items-center gap-2 mb-1">
              <h2 className="text-binance-textMain font-semibold text-lg">{user.username}'s Wallet</h2>
              <span className="text-binance-textSub text-sm flex items-center gap-1 bg-binance-line/30 px-2 py-0.5 rounded-full">
                 0x78...Gr4P <Copy size={12} />
              </span>
           </div>
           <div className="flex items-end gap-2">
              <span className="text-4xl font-bold text-white">${totalUsd.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
              <span className="text-binance-green font-medium mb-1.5 text-sm">+0.21%</span>
           </div>
        </div>

        {/* Action Buttons Grid */}
        <div className="grid grid-cols-4 gap-4 mb-8">
           <div className="flex flex-col items-center gap-2 group cursor-pointer" onClick={handleSendClick}>
              <div className="w-14 h-14 rounded-2xl bg-binance-line/50 hover:bg-binance-line flex items-center justify-center transition-colors">
                 <Upload size={24} className="text-white transform rotate-45" /> {/* Mimic Send Icon */}
              </div>
              <span className="text-sm text-binance-textMain font-medium">Send</span>
           </div>
           
           <div className="flex flex-col items-center gap-2 group cursor-pointer" onClick={onDeposit}>
              <div className="w-14 h-14 rounded-2xl bg-binance-line/50 hover:bg-binance-line flex items-center justify-center transition-colors">
                 <Download size={24} className="text-white" />
              </div>
              <span className="text-sm text-binance-textMain font-medium">Receive</span>
           </div>

           <div className="flex flex-col items-center gap-2 group cursor-pointer" onClick={handleSendClick}>
              <div className="w-14 h-14 rounded-2xl bg-binance-line/50 hover:bg-binance-line flex items-center justify-center transition-colors">
                 <ArrowRightLeft size={24} className="text-white" />
              </div>
              <span className="text-sm text-binance-textMain font-medium">Transfer</span>
           </div>

           <div className="flex flex-col items-center gap-2 group cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-binance-line/50 hover:bg-binance-line flex items-center justify-center transition-colors">
                 <MoreHorizontal size={24} className="text-white" />
              </div>
              <span className="text-sm text-binance-textMain font-medium">More</span>
           </div>
        </div>

        {/* Banner */}
        <div className="relative bg-gradient-to-r from-binance-card to-yellow-900/30 border border-binance-line rounded-xl p-4 mb-8 flex justify-between items-center overflow-hidden">
           <div className="relative z-10">
              <div className="text-binance-textSub text-xs mb-1">$500,000 Exclusive Airdrop</div>
              <div className="text-white font-bold text-lg mb-2">Swap to win up to 1 BTC</div>
              <button className="text-binance-primary text-sm font-semibold hover:underline">Join Now</button>
           </div>
           {/* Decorative Coins */}
           <div className="relative z-10 w-24 h-16 flex items-center justify-center">
               <div className="text-4xl animate-bounce">🪙</div>
           </div>
           <button className="absolute top-2 right-2 text-binance-textSub hover:text-white"><X size={16}/></button>
        </div>

        {/* Crypto List Section */}
        <div>
           <div className="flex items-center gap-6 border-b border-binance-line pb-1 mb-4">
              <button className="pb-2 border-b-2 border-binance-primary text-binance-textMain font-semibold">Crypto</button>
              <button className="pb-2 border-b-2 border-transparent text-binance-textSub hover:text-binance-textMain font-medium">Collectibles</button>
              <div className="ml-auto text-binance-textSub"><LayoutIcon /></div>
           </div>

           <div className="space-y-1">
              {Object.entries(user.balance).map(([symbol, val]) => {
                  const amount = val as number;
                  // Always show BNB, ETH, BTC, USDT even if 0 for the "look"
                  if (amount <= 0 && !['BNB','ETH','BTC'].includes(symbol)) return null; 

                  const ticker = tickers.find(t => t.symbol === symbol);
                  const price = ticker ? ticker.price : 1;
                  const change = ticker ? ticker.change24h : 0;
                  const value = amount * price;

                  return (
                     <div 
                        key={symbol} 
                        onClick={() => ticker && onNavigateToTrade(ticker)}
                        className="flex items-center justify-between p-3 -mx-3 hover:bg-binance-line/30 rounded-lg cursor-pointer transition-colors group"
                     >
                        <div className="flex items-center gap-3">
                           <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm text-white ${
                               symbol === 'BNB' ? 'bg-[#F3BA2F]' : 
                               symbol === 'ETH' ? 'bg-[#627EEA]' : 
                               symbol === 'BTC' ? 'bg-[#F7931A]' : 'bg-green-500'
                           }`}>
                              {symbol === 'BNB' ? <svg viewBox="0 0 32 32" className="w-6 h-6 fill-white"><path d="M16 32C7.163 32 0 24.837 0 16S7.163 0 16 0s16 7.163 16 16-7.163 16-16 16zm-3.884-17.596L16 10.52l3.886 3.886 2.26-2.26L16 6l-6.144 6.144 2.26 2.26zM6 16l2.26 2.26L10.52 16l-2.26-2.26L6 16zm6.116 1.596l-2.263 2.257L16 26l6.145-6.144-2.26-2.26L16 21.48l-3.884-3.884zM21.48 16l2.26 2.26L26 16l-2.26-2.26L21.48 16z"/></svg> : symbol[0]}
                           </div>
                           <div>
                              <div className="font-bold text-binance-textMain text-base">{symbol}</div>
                              <div className={`text-xs ${change >= 0 ? 'text-binance-green' : 'text-binance-red'}`}>
                                 ${price.toLocaleString()} <span className="ml-1">{change > 0 ? '+' : ''}{change.toFixed(2)}%</span>
                              </div>
                           </div>
                        </div>
                        <div className="text-right">
                           <div className="font-bold text-binance-textMain text-base">{amount.toFixed(4)}</div>
                           <div className="text-binance-textSub text-xs">${value.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
                        </div>
                     </div>
                  );
              })}
           </div>
        </div>
      </div>

      {/* Internal Send Modal */}
      {showSendModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
           <div className="bg-binance-card border border-binance-line w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl">
               <div className="p-4 border-b border-binance-line flex justify-between items-center">
                  <h3 className="font-bold text-white">Send Crypto</h3>
                  <button onClick={() => setShowSendModal(false)}><X size={20} className="text-gray-400 hover:text-white"/></button>
               </div>
               <form onSubmit={confirmSend} className="p-6 space-y-5">
                  
                  {/* Crypto Selection */}
                  <div>
                      <label className="block text-xs text-binance-textSub mb-2">Crypto Currency</label>
                      <div className="relative">
                          <select 
                            value={selectedAsset}
                            onChange={(e) => { setSelectedAsset(e.target.value); setSelectedNetwork(''); }}
                            className="w-full bg-binance-bg border border-binance-line rounded-lg p-3 text-white focus:border-binance-primary focus:outline-none text-sm appearance-none"
                          >
                             {Object.keys(user.balance).map(coin => <option key={coin} value={coin}>{coin}</option>)}
                          </select>
                          <ChevronDown className="absolute right-3 top-3.5 text-binance-textSub pointer-events-none" size={16} />
                      </div>
                  </div>

                  {/* Network Selection */}
                  <div>
                      <label className="block text-xs text-binance-textSub mb-2">Network</label>
                      <div className="relative">
                          <select 
                            value={selectedNetwork}
                            onChange={(e) => setSelectedNetwork(e.target.value)}
                            className="w-full bg-binance-bg border border-binance-line rounded-lg p-3 text-white focus:border-binance-primary focus:outline-none text-sm appearance-none"
                          >
                             <option value="">Select Network</option>
                             {getNetworks(selectedAsset).map(net => <option key={net} value={net}>{net}</option>)}
                          </select>
                          <ChevronDown className="absolute right-3 top-3.5 text-binance-textSub pointer-events-none" size={16} />
                      </div>
                  </div>

                  {/* Address */}
                  <div>
                      <label className="block text-xs text-binance-textSub mb-2">Recipient Address</label>
                      <div className="relative">
                          <input 
                            type="text" 
                            placeholder="Paste address" 
                            className="w-full bg-binance-bg border border-binance-line rounded-lg p-3 pr-10 text-white focus:border-binance-primary focus:outline-none text-sm"
                            value={sendAddress}
                            onChange={(e) => setSendAddress(e.target.value)}
                            required
                          />
                          <ScanLine size={18} className="absolute right-3 top-3 text-binance-textSub" />
                      </div>
                  </div>

                  {/* Amount */}
                  <div>
                      <label className="block text-xs text-binance-textSub mb-2">Amount</label>
                      <div className="relative">
                          <input 
                            type="number" 
                            placeholder="0.00" 
                            className="w-full bg-binance-bg border border-binance-line rounded-lg p-3 pr-16 text-white focus:border-binance-primary focus:outline-none text-sm"
                            value={sendAmount}
                            onChange={(e) => setSendAmount(e.target.value)}
                            required
                          />
                          <div className="absolute right-3 top-3 flex items-center gap-2">
                             <span className="text-binance-textSub text-xs">{selectedAsset}</span>
                             <span className="text-binance-primary font-bold text-xs uppercase cursor-pointer">Max</span>
                          </div>
                      </div>
                      <div className="text-right text-xs text-binance-textSub mt-1">
                          Available: {user.balance[selectedAsset]?.toFixed(4)} {selectedAsset}
                      </div>
                  </div>
                  
                  <button type="submit" className="w-full bg-binance-primary text-black font-bold py-3 rounded-lg hover:brightness-110 mt-2">
                      Confirm Send
                  </button>
               </form>
           </div>
        </div>
      )}

      {/* OTP Modal */}
      {showOtpModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
           <div className="bg-binance-card border border-binance-line w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl">
               <div className="p-4 border-b border-binance-line flex justify-between items-center">
                  <h3 className="font-bold text-white">Security Verification</h3>
                  <button onClick={() => setShowOtpModal(false)}><X size={20} className="text-gray-400 hover:text-white"/></button>
               </div>
               <form onSubmit={handleOtpSubmit} className="p-6">
                  <div className="text-center mb-6">
                      <div className="w-16 h-16 bg-binance-yellow/10 rounded-full flex items-center justify-center mx-auto mb-4">
                          <ShieldCheck size={32} className="text-binance-primary"/>
                      </div>
                      <p className="text-sm text-gray-300">Enter the 6-digit code sent to your email</p>
                  </div>

                  <div className="mb-6">
                      <input 
                        type="text" 
                        maxLength={6}
                        placeholder="000000"
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value.replace(/[^0-9]/g, ''))}
                        className="w-full bg-binance-bg border border-binance-line rounded-lg p-4 text-center text-2xl tracking-widest text-white focus:border-binance-primary focus:outline-none"
                        autoFocus
                      />
                  </div>
                  
                  <button type="submit" disabled={otpCode.length < 6} className="w-full bg-binance-primary text-black font-bold py-3 rounded-lg hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed">
                      Submit
                  </button>
                  <p className="text-center text-xs text-binance-textSub mt-4 cursor-pointer hover:text-binance-primary">Resend Code</p>
               </form>
           </div>
        </div>
      )}

      {/* Success Modal (Screenshot Replica) */}
      {showSuccessModal && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
              <div className="bg-binance-card border border-binance-line w-full max-w-md rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                  {/* Header */}
                  <div className="p-4 border-b border-binance-line flex justify-between items-center bg-binance-bg">
                      <h3 className="font-bold text-white text-lg">Withdrawal Details</h3>
                      <button onClick={() => setShowSuccessModal(false)}><X size={20} className="text-gray-400 hover:text-white"/></button>
                  </div>
                  
                  <div className="p-6 overflow-y-auto">
                      {/* Timeline */}
                      <div className="mb-8 pl-2">
                         {/* Step 1: Submitted */}
                         <div className="flex gap-4 relative">
                            <div className="flex flex-col items-center">
                                <div className="w-4 h-4 rounded-full z-10 bg-binance-primary flex items-center justify-center">
                                    <div className="w-2 h-2 bg-white rounded-full"></div>
                                </div>
                                <div className="w-0.5 flex-1 bg-binance-primary min-h-[40px]"></div>
                            </div>
                            <div className="pb-6 -mt-1">
                                <div className="text-sm font-bold text-white">Withdrawal order submitted</div>
                                <div className="text-xs text-gray-500">{currentDate}</div>
                            </div>
                         </div>

                         {/* Step 2: Processing (Active) */}
                         <div className="flex gap-4 relative">
                            <div className="flex flex-col items-center">
                                <div className="w-4 h-4 rounded-full z-10 bg-binance-primary flex items-center justify-center">
                                    <div className="w-2 h-2 bg-white rounded-full"></div>
                                </div>
                                <div className="w-0.5 flex-1 bg-binance-line min-h-[40px]"></div>
                            </div>
                            <div className="pb-6 -mt-1">
                                <div className="text-sm font-bold text-white">System processing</div>
                                <div className="text-xs text-gray-500">{currentDate}</div>
                            </div>
                         </div>

                         {/* Step 3: Completed (Pending) */}
                         <div className="flex gap-4 relative">
                            <div className="flex flex-col items-center">
                                <div className="w-4 h-4 rounded-full z-10 bg-binance-line border-2 border-gray-600"></div>
                            </div>
                            <div className="-mt-1">
                                <div className="text-sm font-bold text-gray-500">Completed</div>
                                <div className="text-xs text-gray-500">Estimated within 24 hours</div>
                            </div>
                         </div>
                      </div>

                      {/* Warning Message */}
                      <div className="bg-binance-bg p-4 rounded-lg mb-6 border border-binance-line">
                          <p className="text-sm text-gray-300 leading-relaxed">
                            Your transaction is currently undergoing security and network checks.
                            <br/><br/>
                            Please note that it may take up to 24 hours to complete.
                            You will be notified once the transfer is confirmed.
                          </p>
                          <div className="mt-2 text-xs text-binance-primary underline cursor-pointer">Why hasn't my withdrawal arrived?</div>
                      </div>

                      {/* Details Table */}
                      <div className="space-y-4">
                          <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-500">Status</span>
                              <span className="text-sm text-binance-primary font-bold flex items-center gap-1">● System Processing</span>
                          </div>
                          <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-500">Date</span>
                              <span className="text-sm text-white">{currentDate}</span>
                          </div>
                          <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-500">Withdraw wallet</span>
                              <span className="text-sm text-white">Spot Wallet</span>
                          </div>
                          <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-500">Coin</span>
                              <span className="text-sm text-white font-bold">{selectedAsset}</span>
                          </div>
                          <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-500">Withdraw amount</span>
                              <span className="text-sm text-white font-bold">{sendAmount || '0.00'}</span>
                          </div>
                          <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-500">Network fee</span>
                              <span className="text-sm text-white">1.00 {selectedAsset}</span>
                          </div>
                          <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-500">Network</span>
                              <span className="text-sm text-white">{selectedNetwork}</span>
                          </div>
                          <div className="flex justify-between items-start">
                              <span className="text-sm text-gray-500">Address</span>
                              <span className="text-sm text-white font-mono break-all text-right w-1/2">{sendAddress || '---'}</span>
                          </div>
                          <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-500">TxID</span>
                              <span className="text-sm text-white flex items-center gap-1">123597394179 <Copy size={12}/></span>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      )}

      {/* Help Article Modal */}
      {showHelpModal && activeArticle !== null && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
               <div className="bg-binance-card border border-binance-line w-full max-w-lg rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
                  <div className="p-4 border-b border-binance-line flex justify-between items-center bg-binance-bg">
                      <h3 className="font-bold text-white flex items-center gap-2">
                          <HelpCircle size={18} className="text-binance-primary"/> Help Center
                      </h3>
                      <button onClick={() => setShowHelpModal(false)}><X size={20} className="text-gray-400 hover:text-white"/></button>
                  </div>
                  <div className="p-6 overflow-y-auto">
                       {helpArticles.filter(a => a.id === activeArticle).map(article => (
                           <div key={article.id}>
                               <h2 className="text-xl font-bold text-white mb-4">{article.title}</h2>
                               <div className="text-gray-300 text-sm leading-7 space-y-4 text-justify">
                                   <p>{article.content}</p>
                                   <div className="bg-binance-yellow/10 border-l-4 border-binance-yellow p-4 rounded-r mt-4">
                                       <p className="text-binance-yellow font-bold text-xs uppercase mb-1">Important Note</p>
                                       <p className="text-gray-300 text-xs">Failure to meet the minimum deposit requirement of $50 from a verified source may result in continued restrictions on sending and withdrawing assets.</p>
                                   </div>
                               </div>
                           </div>
                       ))}
                  </div>
                  <div className="p-4 border-t border-binance-line bg-binance-bg flex justify-end">
                      <button onClick={() => setShowHelpModal(false)} className="px-6 py-2 bg-binance-line text-white rounded hover:bg-binance-line/80">Close</button>
                  </div>
               </div>
          </div>
      )}

    </div>
  );
};

const LayoutIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>
)

export default Assets;
