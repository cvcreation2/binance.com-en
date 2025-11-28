
import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface SecurityModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
}

const SecurityModal: React.FC<SecurityModalProps> = ({ isOpen, onClose, title, message }) => {
  if (!isOpen) return null;

  const displayTitle = title || "Transfer Restricted";
  const displayMessage = message || "For security reasons, new accounts cannot transfer to an external wallet or another Binance user with no previous transaction history. A minimum transaction of $50 is required to enable transfer and send.";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-binance-card border border-binance-line w-full max-w-md rounded-lg shadow-2xl relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <div className="p-8 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-binance-yellow/10 rounded-full flex items-center justify-center mb-6">
            <AlertTriangle size={32} className="text-binance-yellow" />
          </div>
          
          <h2 className="text-xl font-bold text-white mb-4">{displayTitle}</h2>
          
          <p className="text-gray-300 text-sm leading-relaxed mb-6">
            {displayMessage}
          </p>

          <div className="bg-binance-line/30 p-4 rounded text-xs text-left w-full text-gray-400 mb-6 border-l-2 border-binance-yellow">
             <strong>Security Notice:</strong> To enable unrestricted transfers, please complete identity verification or establish a transaction history with the recipient.
          </div>

          <button 
            onClick={onClose}
            className="w-full bg-binance-yellow text-binance-black font-bold py-3 rounded hover:brightness-110 transition-all"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
};

export default SecurityModal;
