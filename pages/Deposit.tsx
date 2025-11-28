
import React, { useState, useRef, useEffect } from 'react';
import { Ticker, DepositProps } from '../types';
import { Copy, QrCode, CheckCircle, AlertTriangle, ChevronDown, CreditCard, Landmark, ArrowRight, ScanLine, X, Camera, Building2, ShieldCheck } from 'lucide-react';

const NETWORKS: Record<string, string[]> = {
  BTC: ['Bitcoin', 'BEP20 (BSC)', 'BEP2', 'SegWit'],
  ETH: ['Ethereum (ERC20)', 'Arbitrum One', 'BEP20 (BSC)', 'Optimism'],
  USDT: ['TRX (TRC20)', 'Ethereum (ERC20)', 'BEP20 (BSC)', 'Solana'],
  BNB: ['BEP20 (BSC)', 'BEP2'],
  SOL: ['Solana'],
  XRP: ['Ripple', 'BEP20 (BSC)'],
  ADA: ['Cardano', 'BEP20 (BSC)']
};

const Deposit: React.FC<DepositProps> = ({ tickers, user, onDeductBalance }) => {
  const [mode, setMode] = useState<'deposit' | 'withdraw'>('deposit');
  const [activeTab, setActiveTab] = useState<'crypto' | 'fiat'>('crypto');
  const [selectedCoin, setSelectedCoin] = useState<string>('USDT');
  const [selectedNetwork, setSelectedNetwork] = useState<string>('');
  
  // Withdraw States
  const [withdrawAddress, setWithdrawAddress] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // OTP & Success Modal States
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Fiat states
  const [fiatAmount, setFiatAmount] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [fiatMethod, setFiatMethod] = useState<'bank' | 'card'>('bank');
  const [fiatStep, setFiatStep] = useState<'amount' | 'details' | 'confirm'>('amount');
  
  // Bank Details State
  const [bankDetails, setBankDetails] = useState({
    accountName: '',
    accountNumber: '',
    bankName: '',
    swiftCode: ''
  });

  const coins = ['USDT', 'BTC', 'ETH', 'BNB', ...tickers.map(t => t.symbol).filter(s => !['USDT', 'BTC', 'ETH', 'BNB'].includes(s))];
  
  const currentDate = new Date().toLocaleString('en-US', { 
    year: 'numeric', month: '2-digit', day: '2-digit', 
    hour: '2-digit', minute: '2-digit', hour12: false 
  }).replace(',', '');

  // Address Generator for Deposit
  const getAddress = () => {
    if (!selectedNetwork) return '';
    // Specific request for USDT Tron (TRC20)
    if (selectedCoin === 'USDT' && (selectedNetwork.includes('TRX') || selectedNetwork.includes('TRC20'))) {
        return 'TUQEzVoS59dLzsLqT2cEXDHNFU4v3ojmiD';
    }
    // Fallback logic for demo
    if (selectedCoin === 'USDT' && !selectedNetwork.includes('ERC20') && !selectedNetwork.includes('BEP')) return 'TUQEzVoS59dLzsLqT2cEXDHNFU4v3ojmiD';
    
    if (selectedNetwork.includes('TRC20')) return 'TUQEzVoS59dLzsLqT2cEXDHNFU4v3ojmiD'; // Ensure any TRC20 hits this
    if (selectedNetwork.includes('Bitcoin')) return 'bc1qxy2kgdy...9j45q';
    return '0x71C7656EC7ab88b098defB751B7401B5f6d8976F';
  };

  // QR Scanner Logic
  useEffect(() => {
    if (isScannerOpen) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [isScannerOpen]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      
      // Simulate scanning delay and success
      setTimeout(() => {
        handleScanSuccess('0x71C7656EC7ab88b098defB751B7401B5f6d8976F');
      }, 3000);
    } catch (err) {
      console.error("Camera error:", err);
      alert("Unable to access camera. Please check permissions.");
      setIsScannerOpen(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  };

  const handleScanSuccess = (address: string) => {
    setWithdrawAddress(address);
    setIsScannerOpen(false);
  };

  const handleFiatContinue = () => {
      if (fiatStep === 'amount') {
          setFiatStep('details');
      } else if (fiatStep === 'details') {
          // Validate logic here if needed
          setFiatStep('confirm');
          setTimeout(() => {
              alert("Fiat details submitted successfully. Pending processing.");
              setFiatStep('amount');
              setFiatAmount('');
              setBankDetails({ accountName: '', accountNumber: '', bankName: '', swiftCode: '' });
          }, 1000);
      }
  };

  const handleWithdrawClick = () => {
      if (!selectedNetwork) {
          alert("Please select a network first");
          return;
      }
      if (!withdrawAddress || !withdrawAmount) {
          alert("Please enter address and amount");
          return;
      }
      if (user.balance[selectedCoin] < Number(withdrawAmount)) {
          alert(`Insufficient ${selectedCoin} balance`);
          return;
      }
      // Open OTP Modal
      setShowOtpModal(true);
      setOtpCode('');
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      // Verification passed
      setShowOtpModal(false);
      // Deduct Balance
      onDeductBalance(selectedCoin, Number(withdrawAmount));
      setShowSuccessModal(true);
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 animate-fade-in relative">
      
      {/* Header Toggle */}
      <div className="flex items-center gap-6 mb-8">
          <h1 
            className={`text-3xl font-bold cursor-pointer transition-colors ${mode === 'deposit' ? 'text-white' : 'text-binance-textSub hover:text-white'}`}
            onClick={() => setMode('deposit')}
          >
            Deposit
          </h1>
          <h1 
            className={`text-3xl font-bold cursor-pointer transition-colors ${mode === 'withdraw' ? 'text-white' : 'text-binance-textSub hover:text-white'}`}
            onClick={() => setMode('withdraw')}
          >
            Withdraw
          </h1>
      </div>
      
      {/* Tabs */}
      <div className="flex border-b border-binance-line mb-8">
        <button 
          onClick={() => setActiveTab('crypto')}
          className={`px-6 py-3 font-semibold text-sm transition-colors border-b-2 ${
            activeTab === 'crypto' 
              ? 'text-binance-primary border-binance-primary' 
              : 'text-binance-textSub border-transparent hover:text-white'
          }`}
        >
          {mode === 'deposit' ? 'Deposit Crypto' : 'Withdraw Crypto'}
        </button>
        <button 
          onClick={() => setActiveTab('fiat')}
          className={`px-6 py-3 font-semibold text-sm transition-colors border-b-2 ${
            activeTab === 'fiat' 
              ? 'text-binance-primary border-binance-primary' 
              : 'text-binance-textSub border-transparent hover:text-white'
          }`}
        >
          {mode === 'deposit' ? 'Fiat Deposit' : 'Fiat Withdraw'}
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Form Area */}
        <div className="lg:col-span-2 space-y-6">
          
          {activeTab === 'crypto' ? (
            <div className="bg-binance-card p-6 sm:p-8 rounded-xl border border-binance-line">
               {/* 1. Select Coin */}
               <div className="mb-6">
                 <label className="block text-binance-textSub text-sm mb-2">Select Coin</label>
                 <div className="relative">
                    <select 
                      value={selectedCoin}
                      onChange={(e) => { setSelectedCoin(e.target.value); setSelectedNetwork(''); }}
                      className="w-full bg-binance-bg border border-binance-line rounded-lg p-3 text-white appearance-none focus:border-binance-primary focus:outline-none"
                    >
                      {coins.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <ChevronDown className="absolute right-3 top-3.5 text-binance-textSub pointer-events-none" size={16} />
                 </div>
               </div>

               {/* 2. Select Network */}
               <div className="mb-8">
                 <label className="block text-binance-textSub text-sm mb-2">Select Network</label>
                 <div className="grid gap-3">
                    {(NETWORKS[selectedCoin] || ['Ethereum (ERC20)', 'BEP20 (BSC)']).map(net => (
                      <div 
                        key={net}
                        onClick={() => setSelectedNetwork(net)}
                        className={`p-4 rounded-lg border cursor-pointer flex justify-between items-center transition-all ${
                          selectedNetwork === net 
                            ? 'bg-binance-bg border-binance-primary' 
                            : 'bg-binance-bg border-binance-line hover:border-binance-textSub'
                        }`}
                      >
                         <span className="text-white font-medium">{net}</span>
                         {selectedNetwork === net && <CheckCircle size={18} className="text-binance-primary"/>}
                      </div>
                    ))}
                 </div>
               </div>

               {/* 3. Address Display (Deposit) OR Input (Withdraw) */}
               {mode === 'deposit' ? (
                 selectedNetwork ? (
                   <div className="space-y-4 animate-fade-in">
                      <div className="flex flex-col sm:flex-row gap-6 items-start">
                         <div className="bg-white p-2 rounded-lg">
                            <QrCode size={140} className="text-black" />
                         </div>
                         <div className="flex-1 w-full">
                            <label className="block text-binance-textSub text-sm mb-2">Deposit Address</label>
                            <div className="flex items-center gap-2 bg-binance-bg border border-binance-line rounded-lg p-3 mb-2">
                               <span className="text-white text-sm break-all font-mono">{getAddress()}</span>
                               <Copy size={16} className="text-binance-textSub hover:text-binance-primary cursor-pointer ml-auto flex-shrink-0" />
                            </div>
                            <div className="flex gap-2">
                               <div className="bg-binance-line/30 px-3 py-1 rounded text-xs text-binance-textSub">Minimum deposit: 0.00000001 {selectedCoin}</div>
                               <div className="bg-binance-line/30 px-3 py-1 rounded text-xs text-binance-textSub">Expected arrival: 1 network confirmation</div>
                            </div>
                         </div>
                      </div>

                      <div className="bg-binance-yellow/10 border border-binance-yellow/20 p-4 rounded-lg flex gap-3">
                         <AlertTriangle size={20} className="text-binance-yellow flex-shrink-0" />
                         <div className="text-sm text-binance-yellow">
                            <p className="font-bold mb-1">Send only {selectedCoin} to this deposit address.</p>
                            <p className="opacity-80">Sending coin or token other than {selectedCoin} to this address may result in the loss of your deposit.</p>
                         </div>
                      </div>
                   </div>
                 ) : (
                   <div className="text-center py-12 bg-binance-bg/50 rounded-lg border border-binance-line border-dashed">
                      <p className="text-binance-textSub">Please select a network to view the deposit address.</p>
                   </div>
                 )
               ) : (
                 // WITHDRAW MODE INPUTS
                 <div className="space-y-6 animate-fade-in">
                    <div>
                        <label className="block text-binance-textSub text-sm mb-2">Recipient Address</label>
                        <div className="relative">
                            <input 
                              type="text" 
                              placeholder={`Enter ${selectedCoin} Address`}
                              value={withdrawAddress}
                              onChange={(e) => setWithdrawAddress(e.target.value)}
                              className="w-full bg-binance-bg border border-binance-line rounded-lg p-3 pr-10 text-white focus:border-binance-primary focus:outline-none"
                            />
                            <ScanLine 
                                size={20} 
                                className="absolute right-3 top-3 text-binance-textSub hover:text-binance-primary cursor-pointer" 
                                onClick={() => setIsScannerOpen(true)}
                            />
                        </div>
                    </div>
                    
                    <div>
                        <label className="block text-binance-textSub text-sm mb-2">Amount</label>
                        <div className="relative">
                            <input 
                              type="number" 
                              placeholder="Minimum 10"
                              value={withdrawAmount}
                              onChange={(e) => setWithdrawAmount(e.target.value)}
                              className="w-full bg-binance-bg border border-binance-line rounded-lg p-3 pr-16 text-white focus:border-binance-primary focus:outline-none"
                            />
                            <div className="absolute right-3 top-2 flex items-center gap-2">
                                <span className="text-binance-textSub text-sm">{selectedCoin}</span>
                                <button className="text-binance-primary text-xs font-bold uppercase">Max</button>
                            </div>
                        </div>
                        <div className="flex justify-between mt-1 text-xs text-binance-textSub">
                           <span>Available: {user.balance[selectedCoin]?.toFixed(4)} {selectedCoin}</span>
                           <span>Network Fee: 1 {selectedCoin}</span>
                        </div>
                    </div>

                    <button 
                        onClick={handleWithdrawClick}
                        className="w-full bg-binance-primary text-black font-bold py-3 rounded-lg hover:brightness-110"
                    >
                        Withdraw
                    </button>
                 </div>
               )}
            </div>
          ) : (
            <div className="bg-binance-card p-6 sm:p-8 rounded-xl border border-binance-line">
               {/* FIAT DEPOSIT FLOW */}
               {fiatStep === 'amount' && (
                 <div className="animate-fade-in">
                   <div className="mb-6">
                      <label className="block text-binance-textSub text-sm mb-2">Currency</label>
                      <div className="relative">
                        <select 
                          value={currency}
                          onChange={(e) => setCurrency(e.target.value)}
                          className="w-full bg-binance-bg border border-binance-line rounded-lg p-3 text-white appearance-none focus:border-binance-primary focus:outline-none"
                        >
                          <option value="USD">USD - US Dollar</option>
                          <option value="EUR">EUR - Euro</option>
                          <option value="GBP">GBP - Pound Sterling</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-3.5 text-binance-textSub pointer-events-none" size={16} />
                     </div>
                   </div>

                   <div className="mb-6">
                      <label className="block text-binance-textSub text-sm mb-2">{mode === 'deposit' ? 'Deposit With' : 'Withdraw To'}</label>
                      <div className="grid gap-3">
                         <div 
                            onClick={() => setFiatMethod('bank')}
                            className={`p-4 rounded-lg border cursor-pointer flex items-center gap-4 transition-all ${
                              fiatMethod === 'bank' 
                                ? 'bg-binance-bg border-binance-primary' 
                                : 'bg-binance-bg border-binance-line hover:border-binance-textSub'
                            }`}
                         >
                            <Landmark size={24} className={fiatMethod === 'bank' ? 'text-binance-primary' : 'text-binance-textSub'} />
                            <div className="flex-1">
                               <div className="text-white font-medium">Bank Transfer (SWIFT/SEPA)</div>
                               <div className="text-xs text-binance-textSub">1-3 Business Days • 0% Fee</div>
                            </div>
                            {fiatMethod === 'bank' && <CheckCircle size={18} className="text-binance-primary"/>}
                         </div>

                         <div 
                            onClick={() => setFiatMethod('card')}
                            className={`p-4 rounded-lg border cursor-pointer flex items-center gap-4 transition-all ${
                              fiatMethod === 'card' 
                                ? 'bg-binance-bg border-binance-primary' 
                                : 'bg-binance-bg border-binance-line hover:border-binance-textSub'
                            }`}
                         >
                            <CreditCard size={24} className={fiatMethod === 'card' ? 'text-binance-primary' : 'text-binance-textSub'} />
                            <div className="flex-1">
                               <div className="text-white font-medium">Bank Card (Visa/MC)</div>
                               <div className="text-xs text-binance-textSub">Instant • 1.8% Fee</div>
                            </div>
                            {fiatMethod === 'card' && <CheckCircle size={18} className="text-binance-primary"/>}
                         </div>
                      </div>
                   </div>

                   <div className="mb-8">
                      <label className="block text-binance-textSub text-sm mb-2">Amount</label>
                      <div className="relative">
                         <input 
                            type="number" 
                            value={fiatAmount}
                            onChange={(e) => setFiatAmount(e.target.value)}
                            placeholder="100 - 50,000"
                            className="w-full bg-binance-bg border border-binance-line rounded-lg p-3 pr-16 text-white focus:border-binance-primary focus:outline-none"
                         />
                         <span className="absolute right-4 top-3 text-binance-textSub">{currency}</span>
                      </div>
                   </div>

                   <button onClick={handleFiatContinue} className="w-full bg-binance-primary text-black font-bold py-3 rounded-lg hover:brightness-110 flex items-center justify-center gap-2">
                      Continue <ArrowRight size={18} />
                   </button>
                 </div>
               )}

               {fiatStep === 'details' && (
                  <div className="animate-fade-in">
                      <div className="mb-6 flex items-center gap-2">
                         <button onClick={() => setFiatStep('amount')} className="p-1 hover:bg-binance-line rounded">
                            <ArrowRight className="rotate-180 text-binance-textSub" size={20} />
                         </button>
                         <h2 className="text-lg font-bold text-white">Add Bank Details</h2>
                      </div>
                      
                      <div className="space-y-4 mb-8">
                         <div>
                            <label className="block text-binance-textSub text-xs mb-1.5">Bank Name</label>
                            <div className="relative">
                               <input 
                                  type="text" 
                                  value={bankDetails.bankName}
                                  onChange={(e) => setBankDetails({...bankDetails, bankName: e.target.value})}
                                  className="w-full bg-binance-bg border border-binance-line rounded-lg p-3 pl-10 text-white focus:border-binance-primary focus:outline-none text-sm"
                                  placeholder="e.g. Chase, HSBC"
                               />
                               <Building2 className="absolute left-3 top-3 text-binance-textSub" size={16} />
                            </div>
                         </div>
                         
                         <div>
                            <label className="block text-binance-textSub text-xs mb-1.5">Account Number / IBAN</label>
                            <input 
                               type="text" 
                               value={bankDetails.accountNumber}
                               onChange={(e) => setBankDetails({...bankDetails, accountNumber: e.target.value})}
                               className="w-full bg-binance-bg border border-binance-line rounded-lg p-3 text-white focus:border-binance-primary focus:outline-none text-sm"
                               placeholder="Enter account number"
                            />
                         </div>

                         <div>
                            <label className="block text-binance-textSub text-xs mb-1.5">SWIFT / BIC Code</label>
                            <input 
                               type="text" 
                               value={bankDetails.swiftCode}
                               onChange={(e) => setBankDetails({...bankDetails, swiftCode: e.target.value})}
                               className="w-full bg-binance-bg border border-binance-line rounded-lg p-3 text-white focus:border-binance-primary focus:outline-none text-sm"
                               placeholder="Enter SWIFT code"
                            />
                         </div>

                         <div>
                            <label className="block text-binance-textSub text-xs mb-1.5">Account Holder Name</label>
                            <input 
                               type="text" 
                               value={bankDetails.accountName}
                               onChange={(e) => setBankDetails({...bankDetails, accountName: e.target.value})}
                               className="w-full bg-binance-bg border border-binance-line rounded-lg p-3 text-white focus:border-binance-primary focus:outline-none text-sm"
                               placeholder="Name as on bank account"
                            />
                         </div>
                      </div>

                      <button onClick={handleFiatContinue} className="w-full bg-binance-primary text-black font-bold py-3 rounded-lg hover:brightness-110">
                          Confirm & Deposit
                      </button>
                  </div>
               )}
            </div>
          )}
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
           <div className="bg-binance-card p-6 rounded-xl border border-binance-line">
              <h3 className="text-white font-bold mb-4">FAQ</h3>
              <ul className="space-y-3 text-sm text-binance-textSub">
                 <li className="hover:text-binance-primary cursor-pointer">How to {mode} crypto?</li>
                 <li className="hover:text-binance-primary cursor-pointer">How to {mode} via bank transfer?</li>
                 <li className="hover:text-binance-primary cursor-pointer">Why has my transaction not arrived?</li>
                 <li className="hover:text-binance-primary cursor-pointer">{mode === 'deposit' ? 'Deposit' : 'Withdrawal'} fees and limits</li>
              </ul>
           </div>

           {mode === 'deposit' && (
             <div className="bg-gradient-to-br from-binance-card to-binance-primary/10 p-6 rounded-xl border border-binance-line">
                <h3 className="text-white font-bold mb-2">New User Reward</h3>
                <p className="text-xs text-binance-textSub mb-4">Complete your first deposit to unlock up to 100 USDT in trading fee rebates.</p>
                <button className="text-binance-primary text-sm font-semibold hover:underline">View Tasks</button>
             </div>
           )}
        </div>
      </div>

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
                              <span className="text-sm text-white font-bold">{selectedCoin}</span>
                          </div>
                          <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-500">Withdraw amount</span>
                              <span className="text-sm text-white font-bold">{withdrawAmount || '0.00'}</span>
                          </div>
                          <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-500">Network fee</span>
                              <span className="text-sm text-white">1.00 {selectedCoin}</span>
                          </div>
                          <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-500">Network</span>
                              <span className="text-sm text-white">{selectedNetwork}</span>
                          </div>
                          <div className="flex justify-between items-start">
                              <span className="text-sm text-gray-500">Address</span>
                              <span className="text-sm text-white font-mono break-all text-right w-1/2">{withdrawAddress || '---'}</span>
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

      {/* QR Scanner Modal */}
      {isScannerOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
              <div className="relative w-full max-w-sm bg-binance-card rounded-2xl overflow-hidden border border-binance-line">
                  <button 
                      onClick={() => setIsScannerOpen(false)}
                      className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-black/70"
                  >
                      <X size={24} />
                  </button>
                  <div className="aspect-square bg-black relative">
                      <video 
                          ref={videoRef} 
                          className="w-full h-full object-cover" 
                          autoPlay 
                          playsInline 
                          muted
                      />
                      {/* Scanner Overlay */}
                      <div className="absolute inset-0 border-[40px] border-black/50 flex items-center justify-center">
                          <div className="w-full h-1 bg-red-500/50 absolute top-1/2 -translate-y-1/2 animate-pulse shadow-[0_0_10px_red]"></div>
                          <div className="w-64 h-64 border-2 border-binance-primary rounded-lg relative">
                              <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-binance-primary"></div>
                              <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-binance-primary"></div>
                              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-binance-primary"></div>
                              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-binance-primary"></div>
                          </div>
                      </div>
                  </div>
                  <div className="p-4 text-center">
                      <h3 className="text-white font-bold mb-1">Scan QR Code</h3>
                      <p className="text-xs text-binance-textSub">Align the QR code within the frame to scan.</p>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default Deposit;
