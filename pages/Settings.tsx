
import React from 'react';
import { Shield, Smartphone, Key, Lock, Bell, Moon } from 'lucide-react';

const Settings: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-8 px-6 animate-fade-in">
        <h1 className="text-2xl font-bold text-white mb-8">Settings</h1>
        
        <div className="space-y-6">
            {/* Security Section */}
            <div className="bg-binance-card rounded-lg border border-binance-line overflow-hidden">
                <div className="p-4 border-b border-binance-line bg-binance-line/10">
                    <h2 className="font-semibold text-white flex items-center gap-2">
                        <Shield size={18} className="text-binance-primary" /> Security
                    </h2>
                </div>
                <div className="p-6 space-y-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-binance-line/30 rounded-full"><Smartphone size={20} className="text-binance-textSub"/></div>
                            <div>
                                <div className="text-white font-medium">Google Authenticator (2FA)</div>
                                <div className="text-xs text-binance-textSub">Recommended for withdrawals and security modifications.</div>
                            </div>
                        </div>
                        <button className="px-4 py-1.5 bg-binance-primary text-black text-sm font-medium rounded hover:brightness-110">Enable</button>
                    </div>
                    <div className="h-px bg-binance-line"></div>
                    <div className="flex items-center justify-between">
                         <div className="flex items-center gap-4">
                            <div className="p-2 bg-binance-line/30 rounded-full"><Key size={20} className="text-binance-textSub"/></div>
                            <div>
                                <div className="text-white font-medium">Anti-Phishing Code</div>
                                <div className="text-xs text-binance-textSub">Protect your email from phishing attacks.</div>
                            </div>
                        </div>
                         <div className="text-binance-green text-sm flex items-center gap-1">
                             <span className="w-2 h-2 rounded-full bg-binance-green"></span> Enabled
                         </div>
                    </div>
                    <div className="h-px bg-binance-line"></div>
                    <div className="flex items-center justify-between">
                         <div className="flex items-center gap-4">
                            <div className="p-2 bg-binance-line/30 rounded-full"><Lock size={20} className="text-binance-textSub"/></div>
                            <div>
                                <div className="text-white font-medium">Login Password</div>
                                <div className="text-xs text-binance-textSub">Last changed: 3 months ago</div>
                            </div>
                        </div>
                        <button className="px-4 py-1.5 bg-binance-line text-white text-sm font-medium rounded hover:bg-binance-line/80">Change</button>
                    </div>
                </div>
            </div>

            {/* Preferences */}
            <div className="bg-binance-card rounded-lg border border-binance-line overflow-hidden">
                <div className="p-4 border-b border-binance-line bg-binance-line/10">
                    <h2 className="font-semibold text-white flex items-center gap-2">
                        <SettingsIcon size={18} className="text-binance-primary" /> Preferences
                    </h2>
                </div>
                <div className="p-6 space-y-6">
                     <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-binance-line/30 rounded-full"><Bell size={20} className="text-binance-textSub"/></div>
                            <div>
                                <div className="text-white font-medium">Notifications</div>
                                <div className="text-xs text-binance-textSub">Manage your email and push notifications.</div>
                            </div>
                        </div>
                        <button className="text-binance-primary text-sm hover:underline">Manage</button>
                    </div>
                     <div className="h-px bg-binance-line"></div>
                     <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-binance-line/30 rounded-full"><Moon size={20} className="text-binance-textSub"/></div>
                            <div>
                                <div className="text-white font-medium">Theme</div>
                                <div className="text-xs text-binance-textSub">Switch between Dark and Light mode.</div>
                            </div>
                        </div>
                        <div className="flex bg-binance-line rounded p-1">
                             <div className="px-3 py-1 bg-binance-card rounded text-xs text-white shadow">Dark</div>
                             <div className="px-3 py-1 text-xs text-binance-textSub cursor-pointer hover:text-white">Light</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

// Helper icon
const SettingsIcon = ({size, className}: {size: number, className: string}) => (
    <svg width={size} height={size} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
)

export default Settings;
