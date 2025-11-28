import React from 'react';

const Orders: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto text-center py-20 animate-fade-in">
        <div className="bg-binance-card p-10 rounded-lg border border-binance-line">
            <div className="w-16 h-16 bg-binance-line rounded-full flex items-center justify-center mx-auto mb-4 text-binance-textSub">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
            </div>
            <h2 className="text-xl text-white font-bold mb-2">No Open Orders</h2>
            <p className="text-binance-textSub">You have no orders right now.</p>
            <button className="mt-6 px-6 py-2 bg-binance-primary text-black font-medium rounded hover:bg-binance-primaryHover transition-colors">
                Trade Now
            </button>
        </div>
    </div>
  );
};

export default Orders;