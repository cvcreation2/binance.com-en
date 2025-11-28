
import React, { useState } from 'react';
import { User } from '../types';
import { BadgeCheck, CreditCard, PieChart, ShieldCheck, X, Building2, User as UserIcon, Globe } from 'lucide-react';

interface AccountProps {
    user: User;
}

const Account: React.FC<AccountProps> = ({ user }) => {
  const [showAddMethodModal, setShowAddMethodModal] = useState(false);
  const [paymentMethods, setPaymentMethods] = useState([
      { type: 'Bank Transfer', details: 'Ended in *8829' },
      { type: 'Revolut', details: 'user@revolut' }
  ]);
  const [newMethod, setNewMethod] = useState({
      bankName: '',
      accountNumber: '',
      swiftCode: '',
      holderName: ''
  });

  const handleAddMethod = () => {
      if(!newMethod.bankName || !newMethod.accountNumber) return;
      setPaymentMethods([...paymentMethods, { type: 'Bank Transfer', details: `${newMethod.bankName} - ${newMethod.accountNumber.slice(-4)}` }]);
      setNewMethod({ bankName: '', accountNumber: '', swiftCode: '', holderName: '' });
      setShowAddMethodModal(false);
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-6 animate-fade-in relative">
        
        {/* Profile Header Card */}
        <div className="bg-binance-card border border-binance-line rounded-lg p-8 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
                 <div className="w-20 h-20 bg-binance-primary rounded-full flex items-center justify-center text-3xl font-bold text-black overflow-hidden">
                     {user.username.charAt(0)}
                 </div>
                 <div>
                     <h1 className="text-2xl font-bold text-white mb-2">{user.username}</h1>
                     <div className="flex items-center gap-3">
                         <span className="text-binance-textSub text-sm">User ID: 956263808</span>
                         <span className="bg-binance-line/50 text-white text-xs px-2 py-0.5 rounded border border-binance-line">Regular User</span>
                         <span className="text-binance-green text-xs flex items-center gap-1"><BadgeCheck size={14}/> Verified</span>
                     </div>
                 </div>
            </div>
            <div className="flex gap-4">
                 <div className="text-center px-6 border-r border-binance-line last:border-0">
                     <div className="text-2xl font-bold text-white">VIP 0</div>
                     <div className="text-xs text-binance-textSub">Current Level</div>
                 </div>
                 <div className="text-center px-6">
                     <div className="text-2xl font-bold text-white">0.0750%</div>
                     <div className="text-xs text-binance-textSub">Maker/Taker Fee</div>
                 </div>
            </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
             {/* Verification Status */}
             <div className="bg-binance-card border border-binance-line rounded-lg p-6">
                 <div className="flex justify-between items-start mb-4">
                     <div className="flex items-center gap-3">
                         <div className="p-2 bg-binance-green/10 rounded"><ShieldCheck size={24} className="text-binance-green"/></div>
                         <h3 className="text-lg font-bold text-white">Identity Verification</h3>
                     </div>
                     <span className="text-binance-green text-sm font-medium">Verified</span>
                 </div>
                 <p className="text-binance-textSub text-sm mb-6">
                     You have completed Intermediate verification. You can enjoy higher limits and more features.
                 </p>
                 <div className="space-y-3">
                     <div className="flex justify-between text-sm">
                         <span className="text-binance-textSub">Fiat Deposit & Withdrawal</span>
                         <span className="text-white">$50K / Daily</span>
                     </div>
                     <div className="flex justify-between text-sm">
                         <span className="text-binance-textSub">P2P Transaction</span>
                         <span className="text-white">Unlimited</span>
                     </div>
                     <div className="flex justify-between text-sm">
                         <span className="text-binance-textSub">Crypto Withdrawal</span>
                         <span className="text-white">8M BUSD / Daily</span>
                     </div>
                 </div>
             </div>

             {/* Payment Methods */}
             <div className="bg-binance-card border border-binance-line rounded-lg p-6">
                 <div className="flex justify-between items-start mb-4">
                     <div className="flex items-center gap-3">
                         <div className="p-2 bg-binance-primary/10 rounded"><CreditCard size={24} className="text-binance-primary"/></div>
                         <h3 className="text-lg font-bold text-white">Payment Methods</h3>
                     </div>
                     <button className="text-binance-primary text-sm font-medium hover:underline">Manage</button>
                 </div>
                 <p className="text-binance-textSub text-sm mb-6">
                     Manage your payment methods for P2P trading and buying crypto.
                 </p>
                 <div className="space-y-4">
                     {paymentMethods.map((pm, idx) => (
                         <div key={idx} className="flex items-center justify-between p-3 bg-binance-bg rounded border border-binance-line">
                             <div className="flex items-center gap-3">
                                 <div className="font-bold text-white">{pm.type}</div>
                             </div>
                             <span className="text-binance-textSub text-xs">{pm.details}</span>
                         </div>
                     ))}
                     <div className="flex items-center justify-between p-3 bg-binance-bg rounded border border-binance-line">
                         <div className="flex items-center gap-3">
                             <div className="font-bold text-white">P2P</div>
                             <span className="text-xs text-binance-textSub">Added {paymentMethods.length} methods</span>
                         </div>
                     </div>
                     <button 
                        onClick={() => setShowAddMethodModal(true)}
                        className="w-full py-2 bg-binance-line text-white text-sm rounded hover:bg-binance-line/80 transition-colors"
                     >
                         + Add Payment Method
                     </button>
                 </div>
             </div>
        </div>

        {/* Add Payment Method Modal */}
        {showAddMethodModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
                <div className="bg-binance-card border border-binance-line w-full max-w-md rounded-lg shadow-2xl overflow-hidden">
                    <div className="p-4 border-b border-binance-line flex justify-between items-center bg-binance-bg">
                        <h3 className="font-bold text-white">Add Bank Account</h3>
                        <button onClick={() => setShowAddMethodModal(false)}><X size={20} className="text-gray-400 hover:text-white"/></button>
                    </div>
                    <div className="p-6 space-y-4">
                        <div className="bg-binance-yellow/10 border border-binance-yellow/20 p-3 rounded text-xs text-gray-300 mb-2">
                            Ensure the bank account holder name matches your verified Binance account name.
                        </div>
                        
                        <div>
                            <label className="block text-binance-textSub text-xs mb-1.5">Bank Name</label>
                            <div className="relative">
                                <input 
                                    type="text" 
                                    className="w-full bg-binance-bg border border-binance-line rounded-lg p-3 pl-10 text-white focus:border-binance-primary focus:outline-none text-sm"
                                    placeholder="e.g. Citibank"
                                    value={newMethod.bankName}
                                    onChange={(e) => setNewMethod({...newMethod, bankName: e.target.value})}
                                />
                                <Building2 size={16} className="absolute left-3 top-3 text-binance-textSub"/>
                            </div>
                        </div>

                        <div>
                            <label className="block text-binance-textSub text-xs mb-1.5">Account Number / IBAN</label>
                            <div className="relative">
                                <input 
                                    type="text" 
                                    className="w-full bg-binance-bg border border-binance-line rounded-lg p-3 pl-10 text-white focus:border-binance-primary focus:outline-none text-sm"
                                    placeholder="Enter account number"
                                    value={newMethod.accountNumber}
                                    onChange={(e) => setNewMethod({...newMethod, accountNumber: e.target.value})}
                                />
                                <CreditCard size={16} className="absolute left-3 top-3 text-binance-textSub"/>
                            </div>
                        </div>

                        <div>
                            <label className="block text-binance-textSub text-xs mb-1.5">SWIFT / BIC Code</label>
                            <div className="relative">
                                <input 
                                    type="text" 
                                    className="w-full bg-binance-bg border border-binance-line rounded-lg p-3 pl-10 text-white focus:border-binance-primary focus:outline-none text-sm"
                                    placeholder="Enter SWIFT code"
                                    value={newMethod.swiftCode}
                                    onChange={(e) => setNewMethod({...newMethod, swiftCode: e.target.value})}
                                />
                                <Globe size={16} className="absolute left-3 top-3 text-binance-textSub"/>
                            </div>
                        </div>

                        <div>
                            <label className="block text-binance-textSub text-xs mb-1.5">Holder Name</label>
                            <div className="relative">
                                <input 
                                    type="text" 
                                    className="w-full bg-binance-bg border border-binance-line rounded-lg p-3 pl-10 text-white focus:border-binance-primary focus:outline-none text-sm"
                                    placeholder="Your full name"
                                    value={newMethod.holderName}
                                    onChange={(e) => setNewMethod({...newMethod, holderName: e.target.value})}
                                />
                                <UserIcon size={16} className="absolute left-3 top-3 text-binance-textSub"/>
                            </div>
                        </div>

                        <button 
                            onClick={handleAddMethod}
                            className="w-full bg-binance-primary text-black font-bold py-3 rounded-lg hover:brightness-110 mt-2"
                        >
                            Confirm
                        </button>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};

export default Account;
