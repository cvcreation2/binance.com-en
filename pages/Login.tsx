
import React, { useState } from 'react';
import { ShieldAlert, X, Smartphone, QrCode, User as UserIcon } from 'lucide-react';

interface LoginProps {
  onLogin: (username: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  // Password removed to match screenshot flow (Email -> Next -> Password/OTP)
  // For this demo, "Continue" triggers the OTP flow directly.
  const [isLoading, setIsLoading] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpCode, setOtpCode] = useState('');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsLoading(true);
    // Simulate API check then show OTP
    setTimeout(() => {
        setIsLoading(false);
        setShowOtpModal(true);
    }, 1000);
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      // Use the part before @ as the username for display, or a default if empty
      const username = email ? (email.includes('@') ? email.split('@')[0] : email) : "User";
      onLogin(username);
  };

  return (
    <div className="min-h-screen bg-[#181A20] flex flex-col items-center justify-between font-sans text-[#EAECEF]">
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-[480px] px-4 pt-10">
        
        {/* Logo */}
        <div className="mb-8 flex items-center gap-2">
            <svg className="w-6 h-6 text-[#FCD535]" viewBox="0 0 32 32" fill="currentColor">
                <path d="M16 0L9.8 6.2L16 12.4L22.2 6.2L16 0ZM6.2 9.8L0 16L6.2 22.2L12.4 16L6.2 9.8ZM16 19.6L9.8 25.8L16 32L22.2 25.8L16 19.6ZM25.8 9.8L19.6 16L25.8 22.2L32 16L25.8 9.8ZM16 7.4L18.8 10.2L16 13L13.2 10.2L16 7.4Z"/>
            </svg>
            <span className="text-2xl font-bold text-[#FCD535] tracking-tight">BINANCE</span>
        </div>

        {/* Login Card */}
        <div className="w-full bg-[#1E2329] p-8 rounded-2xl border border-[#2B3139] shadow-xl">
            {/* Header */}
            <div className="flex justify-between items-start mb-8">
                <h2 className="text-[32px] font-bold text-white leading-tight">Log in</h2>
                <div className="cursor-pointer group relative">
                    <QrCode size={24} className="text-[#848E9C] group-hover:text-[#FCD535] transition-colors"/>
                    <div className="absolute top-8 right-0 bg-[#2B3139] text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Scan to Login</div>
                </div>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                    <label className="block text-[#EAECEF] text-sm mb-2 font-medium">Email/Phone number</label>
                    <input 
                        type="text" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email/Phone (without country code)"
                        className="w-full bg-[#181A20] border border-[#2B3139] rounded-lg p-3 text-white placeholder-[#474D57] focus:outline-none focus:border-[#FCD535] hover:border-[#848E9C] transition-colors"
                        required
                    />
                </div>

                <button 
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-[#FCD535] text-black font-bold py-3 rounded-lg hover:bg-[#F0B90B] transition-all flex justify-center text-base disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {isLoading ? (
                        <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                    ) : "Continue"}
                </button>
            </form>

            {/* Divider */}
            <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-[#2B3139]"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-[#1E2329] text-[#848E9C]">or</span>
                </div>
            </div>

            {/* Social Buttons */}
            <div className="space-y-3">
                <button className="w-full flex items-center justify-center gap-3 bg-transparent border border-[#2B3139] hover:bg-[#2B3139] text-white py-3 rounded-lg transition-colors font-medium text-sm">
                    <UserIcon size={18} className="text-white"/>
                    Continue with Passkey
                </button>
                
                <button className="w-full flex items-center justify-center gap-3 bg-transparent border border-[#2B3139] hover:bg-[#2B3139] text-white py-3 rounded-lg transition-colors font-medium text-sm">
                    <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                    Continue with Google
                </button>

                <button className="w-full flex items-center justify-center gap-3 bg-transparent border border-[#2B3139] hover:bg-[#2B3139] text-white py-3 rounded-lg transition-colors font-medium text-sm">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.1 2.69-1.01 3.93-.48 1.66.71 2.42 2.21 2.42 2.21s-1.31.75-1.37 2.6c0 1.97 1.72 2.95 1.72 2.95-.36 1.36-1.12 2.89-1.78 4.89zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>
                    Continue with Apple
                </button>

                <button className="w-full flex items-center justify-center gap-3 bg-transparent border border-[#2B3139] hover:bg-[#2B3139] text-white py-3 rounded-lg transition-colors font-medium text-sm">
                    <svg className="w-5 h-5 text-[#24A1DE]" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 11.944 0zm8.68 7.01c.23-.84-.36-1.28-1.06-1.02-3.66 1.41-7.14 2.86-10.92 4.49-1.44.63-1.63 1.25-.45 1.63 1.35.43 3.01.95 3.01.95l1.62 5.14c.22.68.86.37 1.1-.3l2.25-3.32 4.14 3.02c.96.53 1.68.25 1.95-.9.65-2.73 1.87-7.66 2.06-9.69h-.7z"/></svg>
                    Continue with Telegram
                </button>
            </div>

            <div className="mt-8 text-center">
                <a href="#" className="text-[#FCD535] font-bold text-sm hover:underline hover:text-[#F0B90B]">Create a Binance Account</a>
            </div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="w-full py-6 flex justify-center">
        <div className="flex gap-6 text-[#474D57] text-xs font-medium">
            <span className="cursor-pointer hover:text-[#EAECEF]">English</span>
            <span className="cursor-pointer hover:text-[#EAECEF]">Cookies</span>
            <span className="cursor-pointer hover:text-[#EAECEF]">Terms</span>
            <span className="cursor-pointer hover:text-[#EAECEF]">Privacy</span>
        </div>
      </div>

       {/* Security Verification Modal (Retained as requested) */}
       {showOtpModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-fade-in">
           <div className="bg-[#1E2329] border border-[#2B3139] w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl">
               <div className="p-4 border-b border-[#2B3139] flex justify-between items-center bg-[#181A20]">
                  <h3 className="font-bold text-white flex items-center gap-2">
                     <ShieldAlert size={20} className="text-[#FCD535]"/> Security Verification
                  </h3>
                  <button onClick={() => setShowOtpModal(false)}><X size={20} className="text-gray-400 hover:text-white"/></button>
               </div>
               <form onSubmit={handleOtpSubmit} className="p-6">
                  <div className="text-center mb-6">
                      <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-500/20">
                          <Smartphone size={32} className="text-red-500"/>
                      </div>
                      <h4 className="text-lg font-bold text-white mb-2">New Device Detected</h4>
                      <p className="text-sm text-gray-300 leading-relaxed">
                         You are logging in from an unknown device. For your security, please enter the verification code sent to your phone number ending in <strong className="text-white">8494</strong>.
                      </p>
                  </div>

                  <div className="mb-6">
                      <input 
                        type="text" 
                        maxLength={6}
                        placeholder="000000"
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value.replace(/[^0-9]/g, ''))}
                        className="w-full bg-[#181A20] border border-[#2B3139] rounded-lg p-4 text-center text-2xl tracking-widest text-white focus:border-[#FCD535] focus:outline-none"
                        autoFocus
                      />
                  </div>
                  
                  <button type="submit" disabled={otpCode.length < 6} className="w-full bg-[#FCD535] text-black font-bold py-3 rounded-lg hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed">
                      Verify & Log In
                  </button>
                  <p className="text-center text-xs text-[#848E9C] mt-4 cursor-pointer hover:text-[#FCD535]">Resend Code</p>
               </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default Login;
