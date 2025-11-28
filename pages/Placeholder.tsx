
import React from 'react';
import { View } from '../types';
import { Construction } from 'lucide-react';

interface PlaceholderProps {
    title: string;
    description?: string;
}

const Placeholder: React.FC<PlaceholderProps> = ({ title, description }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in px-4">
        <div className="w-20 h-20 bg-binance-line rounded-full flex items-center justify-center mb-6">
            <Construction size={40} className="text-binance-primary" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">{title}</h1>
        <p className="text-binance-textSub max-w-md">
            {description || "This feature is currently under development or is a placeholder for the demo."}
        </p>
        <button className="mt-8 px-8 py-2.5 bg-binance-primary text-black font-semibold rounded hover:brightness-110 transition-all">
            Go Back Dashboard
        </button>
    </div>
  );
};

export default Placeholder;
