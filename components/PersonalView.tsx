import React, { useState } from 'react';
import { Account, Transaction, SubViewType, DigitalCreditAccount, Biller } from '../types';
import { RefreshCcw, FileText, QrCode, ArrowUpRight, ArrowDownLeft, ChevronLeft, CheckCircle, Calculator, Smartphone, Zap, Shield, Wifi, ChevronRight, Wallet, TrendingUp } from 'lucide-react';

interface PersonalViewProps {
  account: Account;
  digitalCredit: DigitalCreditAccount;
  transactions: Transaction[];
  onTransaction: (tx: Transaction) => void;
}

const BILL_CATEGORIES = [
  { id: 'TELECOM', name: 'Mobile', icon: Smartphone, color: 'text-sun-cyan' },
  { id: 'UTILITY', name: 'Utility', icon: Zap, color: 'text-sun-orange' },
  { id: 'INSURANCE', name: 'Insur.', icon: Shield, color: 'text-emerald-400' },
  { id: 'INTERNET', name: 'Data', icon: Wifi, color: 'text-purple-400' }
];

const BILLERS: Record<string, Biller[]> = {
  'TELECOM': [
    { id: 'DIA', name: 'Dialog', category: 'TELECOM' },
    { id: 'MOB', name: 'Mobitel', category: 'TELECOM' },
  ],
  'UTILITY': [
    { id: 'CEB', name: 'CEB', category: 'UTILITY' },
  ],
  'INTERNET': [
      { id: 'SLT', name: 'SLT Fibre', category: 'INTERNET' },
  ]
};

const PersonalView: React.FC<PersonalViewProps> = ({ account, digitalCredit, transactions, onTransaction }) => {
  const [currentView, setCurrentView] = useState<SubViewType>('DASHBOARD');

  // --- COMPONENT: DASHBOARD ---
  const Dashboard = () => (
    <div className="flex flex-col h-full animate-fade-in pb-32">
      {/* Glass Cards Carousel */}
      <div className="pt-2 pb-8">
        <div className="flex overflow-x-auto snap-x snap-mandatory px-8 space-x-6 pb-6 no-scrollbar">
            
            {/* CARD 1: SAVINGS (Glass with Gradient Sheen) */}
            <div className="snap-center shrink-0 w-[85%] relative transform transition-transform">
                <div className="h-56 rounded-[2.5rem] glass-panel p-8 flex flex-col justify-between relative overflow-hidden group hover:bg-white/10 transition-colors">
                    <div className="absolute top-0 right-0 w-[150%] h-[150%] bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-30 pointer-events-none"></div>
                    
                    {/* Header */}
                    <div className="flex justify-between items-start z-10">
                        <div>
                            <p className="text-sun-cyan text-xs font-extrabold tracking-[0.2em] uppercase drop-shadow-md">Savings</p>
                            <p className="text-slate-300 font-mono text-lg tracking-widest mt-1 font-bold">**** 8822</p>
                        </div>
                        <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-glass-inset">
                             <Wallet size={24} className="text-slate-300" />
                        </div>
                    </div>
                    
                    <div className="z-10">
                        <p className="text-slate-400 text-xs font-bold mb-2 uppercase tracking-wide">Available Balance</p>
                        <h2 className="text-4xl font-extrabold text-white text-braille tracking-tight">
                            <span className="text-2xl text-slate-400 align-top mr-1">LKR</span>
                            {account.balance.toLocaleString('en-US', { notation: "compact" })}
                        </h2>
                    </div>
                </div>
            </div>

            {/* CARD 2: INFINITY CREDIT (Darker with Sun Glow) */}
            <div className="snap-center shrink-0 w-[85%] relative transform transition-transform">
                <div className="h-56 rounded-[2.5rem] glass-panel bg-black/40 p-8 flex flex-col justify-between relative overflow-hidden group">
                     {/* Ambient Glow */}
                     <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-sun-orange opacity-20 blur-[50px] rounded-full"></div>

                     <div className="flex justify-between items-start z-10">
                        <div className="flex items-center space-x-2">
                            <Zap size={18} className="text-sun-orange fill-current drop-shadow-[0_0_8px_rgba(255,158,128,0.8)]" />
                            <p className="text-sun-orange text-xs font-extrabold tracking-[0.2em] uppercase drop-shadow-md">Infinity</p>
                        </div>
                        <div className="px-3 py-1 rounded-xl bg-sun-orange/10 border border-sun-orange/20 text-[10px] font-bold text-sun-orange">
                            VIRTUAL
                        </div>
                    </div>

                    <div className="z-10 text-white">
                         <div className="flex justify-between items-end mb-4">
                             <h2 className="text-3xl font-extrabold text-braille">
                                 {((digitalCredit.limit - digitalCredit.used)/1000).toFixed(1)}k
                             </h2>
                             <p className="text-slate-400 text-xs font-bold uppercase">Limit</p>
                         </div>
                         {/* Sun Cascade Progress Bar */}
                         <div className="w-full bg-black/50 h-3 rounded-full shadow-glass-inset overflow-hidden">
                             <div 
                                style={{ width: `${(digitalCredit.used / digitalCredit.limit) * 100}%` }} 
                                className="h-full bg-sun-cascade shadow-[0_0_15px_rgba(255,158,128,0.6)]"
                             ></div>
                         </div>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Glass Action Buttons */}
      <div className="px-8 grid grid-cols-4 gap-6 mb-10">
        {[
            { label: 'Reload', icon: RefreshCcw, color: 'text-sun-orange', action: () => {} },
            { label: 'Bill Pay', icon: FileText, color: 'text-sun-cyan', action: () => setCurrentView('BILLPAY') },
            { label: 'Wealth', icon: TrendingUp, color: 'text-emerald-400', action: () => setCurrentView('WEALTH') },
            { label: 'Send', icon: ArrowUpRight, color: 'text-purple-400', action: () => setCurrentView('TRANSFER') }
        ].map((item, i) => (
            <button key={i} onClick={item.action} className="flex flex-col items-center group">
                <div className="w-16 h-16 rounded-3xl glass-panel flex items-center justify-center group-active:scale-95 transition-all duration-300 hover:bg-white/10 hover:border-white/30 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                    <item.icon size={26} className={`${item.color} drop-shadow-md`} strokeWidth={2} />
                </div>
                <span className="text-[10px] font-extrabold text-slate-400 mt-3 uppercase tracking-wide">{item.label}</span>
            </button>
        ))}
      </div>

      {/* Transactions List */}
      <div className="px-8 flex-1">
          <div className="flex justify-between items-center mb-6">
             <h3 className="text-slate-400 font-extrabold text-xs uppercase tracking-widest">Recent Activity</h3>
          </div>
          
          <div className="space-y-4">
            {transactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-4 rounded-3xl glass-panel hover:bg-white/5 transition-colors border-0">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-black/20 ${tx.type === 'DEBIT' ? 'text-sun-orange' : 'text-emerald-400'}`}>
                    {tx.type === 'DEBIT' ? <ArrowUpRight size={20} strokeWidth={2.5} /> : <ArrowDownLeft size={20} strokeWidth={2.5} />}
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm">{tx.description}</p>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wide">{new Date(tx.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <span className={`font-extrabold text-sm ${tx.type === 'DEBIT' ? 'text-slate-300' : 'text-emerald-400 shadow-emerald-400/20 drop-shadow-sm'}`}>
                  {tx.type === 'DEBIT' ? '-' : '+'} {tx.amount.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
      </div>
    </div>
  );

  // --- COMPONENT: WEALTH (SUN CASCADE SLIDER) ---
  const WealthView = () => {
    const [amount, setAmount] = useState<number>(250000);
    
    // Derived values
    const maxAmount = 500000;
    const percentage = (amount / maxAmount) * 100;

    return (
        <div className="flex flex-col h-full animate-fade-in relative px-8 pt-6 pb-32">
             <div className="flex items-center space-x-6 mb-8">
                <button onClick={() => setCurrentView('DASHBOARD')} className="p-3 rounded-2xl glass-panel hover:bg-white/10 transition-colors">
                    <ChevronLeft size={24} className="text-white" strokeWidth={2} />
                </button>
                <h2 className="text-2xl font-extrabold text-white text-braille">Wealth Plan</h2>
            </div>

            <div className="flex-1 flex space-x-8">
                {/* Left Control Panel */}
                <div className="flex-1 flex flex-col justify-between py-2">
                    <div>
                        <p className="text-slate-400 text-xs font-extrabold uppercase tracking-widest mb-4">Target Amount</p>
                        <h2 className="text-4xl font-extrabold text-white text-braille mb-1">
                            {(amount/1000).toFixed(0)}k
                        </h2>
                        <p className="text-sun-cyan text-xs font-bold mb-10 drop-shadow-[0_0_5px_rgba(0,229,255,0.5)]">Est. Return: 14.5%</p>

                        <div className="space-y-4">
                             <div className="w-full p-4 rounded-3xl glass-panel bg-white/5 border-sun-orange/30 flex justify-between items-center shadow-[0_0_15px_rgba(255,158,128,0.15)]">
                                <span className="text-sm font-bold text-sun-orange">Standard</span>
                                <CheckCircle size={18} className="text-sun-orange fill-current" />
                             </div>
                             <div className="w-full p-4 rounded-3xl glass-panel flex justify-between items-center opacity-60">
                                <span className="text-sm font-bold text-slate-400">Senior Citizen</span>
                             </div>
                        </div>
                    </div>
                    
                    <button className="w-full py-5 rounded-2xl bg-gradient-to-r from-sun-orange to-sun-yellow text-sun-base font-extrabold shadow-sun-glow hover:scale-[1.02] active:scale-[0.98] transition-all">
                        Create Deposit
                    </button>
                </div>

                {/* Right: The Sun Cascade Slider */}
                <div className="w-28 glass-panel rounded-[3rem] flex flex-col items-center py-8 relative bg-black/20">
                    {/* The Track Container */}
                    <div className="relative h-full w-3 bg-black/40 rounded-full">
                        
                        {/* The Sun Cascade Gradient (Fill) */}
                        <div 
                            className="absolute bottom-0 w-full rounded-full bg-sun-cascade shadow-sun-glow"
                            style={{ height: `${percentage}%` }}
                        ></div>

                        {/* The 3D Knob */}
                        <div 
                            className="absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-sun-knob shadow-knob z-10 flex items-center justify-center transition-all duration-75 cursor-grab active:cursor-grabbing"
                            style={{ bottom: `calc(${percentage}% - 24px)` }}
                        >
                            {/* Inner Gold Ring */}
                            <div className="w-8 h-8 rounded-full border-2 border-sun-orange/80 shadow-inner"></div>
                        </div>
                    </div>

                    {/* Invisible Input Overlay */}
                    <input 
                         type="range" 
                         min="0" 
                         max="500000" 
                         step="5000"
                         value={amount}
                         onChange={(e) => setAmount(Number(e.target.value))}
                         className="vertical-slider absolute top-0 left-0 w-full h-full opacity-0 z-20 cursor-pointer"
                         style={{ transform: 'rotate(180deg)' }} // HTML ranges go L-R, we want B-T, so rotate
                    />

                    {/* Labels */}
                    <div className="absolute top-8 right-4 translate-x-full text-[10px] font-bold text-slate-500">500k</div>
                    <div className="absolute bottom-8 right-4 translate-x-full text-[10px] font-bold text-slate-500">0</div>
                </div>
            </div>
        </div>
    );
  };

  // --- COMPONENT: BILL PAYMENT ---
  const BillPaymentView = () => {
     return (
        <div className="flex flex-col h-full animate-fade-in px-8 pt-6">
            <div className="flex items-center space-x-6 mb-10">
                <button onClick={() => setCurrentView('DASHBOARD')} className="p-3 rounded-2xl glass-panel hover:bg-white/10 transition-colors">
                    <ChevronLeft size={24} className="text-white" strokeWidth={2} />
                </button>
                <h2 className="text-2xl font-extrabold text-white text-braille">Pay Bills</h2>
            </div>

            <div className="grid grid-cols-2 gap-6">
                {BILL_CATEGORIES.map(cat => (
                    <button key={cat.id} className="aspect-square rounded-[2.5rem] glass-panel hover:bg-white/10 flex flex-col items-center justify-center active:scale-95 transition-all group border-0">
                         <div className={`w-16 h-16 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 transition-all shadow-glass-inset`}>
                             <cat.icon size={32} className={`${cat.color} drop-shadow-md`} strokeWidth={2} />
                         </div>
                         <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wide group-hover:text-white transition-colors">{cat.name}</span>
                    </button>
                ))}
            </div>
        </div>
     );
  }

  if(currentView === 'TRANSFER') return <WealthView />;

  return (
    <>
        {currentView === 'DASHBOARD' && <Dashboard />}
        {currentView === 'WEALTH' && <WealthView />}
        {currentView === 'BILLPAY' && <BillPaymentView />}
    </>
  );
};

export default PersonalView;