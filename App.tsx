import React, { useState, useEffect } from 'react';
import { AppMode, Account, Transaction, DigitalCreditAccount } from './types';
import PersonalView from './components/PersonalView';
import MerchantView from './components/MerchantView';
import { DeviceBindingService } from './services/deviceBinding';
import { Shield, Fingerprint, RefreshCw, LayoutGrid, Smartphone, Menu, Bell, CreditCard, User, LogOut } from 'lucide-react';

// --- MOCK DATA ---
const INITIAL_ACCOUNT: Account = {
  accountNumber: '0012882299',
  type: 'SAVINGS',
  balance: 145000.00,
  currency: 'LKR'
};

const INITIAL_CREDIT: DigitalCreditAccount = {
  limit: 100000.00,
  used: 12450.00,
  dueDate: '2026-01-25',
  isEnabled: true
};

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: '1', date: '2026-01-06T10:30:00', description: 'Keells Super', amount: 4500.00, type: 'DEBIT', status: 'SUCCESS', source: 'DIGITAL_CREDIT' },
  { id: '2', date: '2026-01-05T14:15:00', description: 'Fund Transfer', amount: 25000.00, type: 'CREDIT', status: 'SUCCESS', source: 'SAVINGS' },
  { id: '3', date: '2026-01-04T09:00:00', description: 'Dialog Reload', amount: 500.00, type: 'DEBIT', status: 'SUCCESS', source: 'SAVINGS' },
];

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [appMode, setAppMode] = useState<AppMode>(AppMode.PERSONAL);
  const [isLoading, setIsLoading] = useState(false);
  const [deviceSig, setDeviceSig] = useState<string>('');
  
  // App State
  const [account, setAccount] = useState<Account>(INITIAL_ACCOUNT);
  const [digitalCredit, setDigitalCredit] = useState<DigitalCreditAccount>(INITIAL_CREDIT);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [merchantSales, setMerchantSales] = useState<Transaction[]>([]);

  useEffect(() => {
    const init = async () => {
      const sig = await DeviceBindingService.getDeviceSignature();
      setDeviceSig(sig);
    };
    init();
  }, []);

  const handleLogin = async () => {
    setIsLoading(true);
    setTimeout(() => {
        setIsLoading(false);
        setIsAuthenticated(true);
    }, 1500);
  };

  const handleTransaction = (tx: Transaction) => {
    const newTx = { ...tx, id: Math.random().toString(36).substr(2, 9), date: new Date().toISOString() };
    if (appMode === AppMode.PERSONAL) {
        setTransactions(prev => [newTx, ...prev]);
        if (newTx.source === 'DIGITAL_CREDIT') {
           setDigitalCredit(prev => ({ ...prev, used: prev.used + (newTx.type === 'DEBIT' ? newTx.amount : -newTx.amount) }));
        } else {
           setAccount(prev => ({ ...prev, balance: prev.balance + (newTx.type === 'DEBIT' ? -newTx.amount : newTx.amount) }));
        }
    } else {
        setMerchantSales(prev => [newTx, ...prev]);
    }
  };

  // --- BACKGROUND WRAPPER (Sun Cascade Atmosphere) ---
  const AmbientWrapper = ({ children }: { children: React.ReactNode }) => (
    <div className="min-h-screen w-full flex justify-center items-center bg-sun-base relative overflow-hidden font-sans">
        {/* Layer 1: Ambient Glow Orbs */}
        <div className="absolute top-[-150px] left-[-150px] w-[500px] h-[500px] rounded-full bg-orange-400 opacity-20 blur-[100px] animate-float"></div>
        <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] rounded-full bg-blue-600 opacity-20 blur-[120px]"></div>
        <div className="absolute top-[30%] right-[10%] w-[200px] h-[200px] rounded-full bg-sun-cyan opacity-10 blur-[80px]"></div>
        
        {children}
    </div>
  );

  // --- LOGIN SCREEN (Dark Glass) ---
  if (!isAuthenticated) {
    return (
      <AmbientWrapper>
        <div className="w-full max-w-sm flex flex-col items-center relative z-10 px-6">
            
            {/* 3D Glass Icon */}
            <div className="w-24 h-24 rounded-3xl glass-panel flex items-center justify-center mb-8 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-tr from-sun-cyan/20 to-transparent"></div>
                <Shield size={40} className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" strokeWidth={1.5} />
            </div>
            
            <h1 className="text-4xl font-extrabold text-white text-braille mb-2 tracking-tight">Cargills <span className="text-sun-orange">Next</span></h1>
            <p className="text-slate-400 text-sm font-bold tracking-widest uppercase mb-12">Zero Trust • Digital</p>

            <div className="w-full p-8 rounded-[2.5rem] glass-panel relative overflow-hidden">
                {/* Subtle sheen */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

                <div className="space-y-6">
                    <div className="relative group">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-sun-cyan transition-colors" size={18} />
                        <input 
                            type="text" 
                            className="w-full pl-12 pr-6 py-4 rounded-2xl bg-black/20 border border-white/5 text-white placeholder-slate-500 focus:outline-none focus:bg-black/40 focus:border-sun-cyan/50 transition-all" 
                            placeholder="User ID" 
                            defaultValue="kamal_retail" 
                        />
                    </div>
                    <div className="relative group">
                        <Fingerprint className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-sun-cyan transition-colors" size={18} />
                        <input 
                            type="password" 
                            className="w-full pl-12 pr-6 py-4 rounded-2xl bg-black/20 border border-white/5 text-white placeholder-slate-500 focus:outline-none focus:bg-black/40 focus:border-sun-cyan/50 transition-all" 
                            placeholder="Password" 
                        />
                    </div>
                </div>

                <button 
                    onClick={handleLogin}
                    disabled={isLoading}
                    className="w-full mt-8 py-4 rounded-2xl bg-gradient-to-r from-sun-orange to-sun-yellow text-sun-base font-extrabold text-lg shadow-sun-glow hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-white/20"></div>
                    {isLoading ? <RefreshCw className="animate-spin" /> : "AUTHENTICATE"}
                </button>
            </div>
            
             <p className="mt-8 text-[10px] text-slate-600 font-mono">{deviceSig.substring(0,20)}...</p>
        </div>
      </AmbientWrapper>
    );
  }

  // --- MAIN APP ---
  const isMerchant = appMode === AppMode.MERCHANT;

  return (
    <AmbientWrapper>
      {/* Mobile Frame - The "Glass Slab" */}
      <div className="w-full max-w-md h-[95vh] rounded-[3rem] glass-panel relative flex flex-col overflow-hidden transition-all duration-500 border border-white/10 shadow-glass-card">
        
        {/* Header */}
        <header className="px-8 pt-8 pb-4 flex justify-between items-center z-20">
            <div className="flex items-center space-x-4">
                <button className="p-3 rounded-2xl glass-panel hover:bg-white/10 transition-colors border-0">
                    <Menu size={20} className="text-white" />
                </button>
                <div>
                   <h1 className="text-[10px] font-extrabold tracking-[0.2em] uppercase text-sun-orange mb-1 shadow-black drop-shadow-md">
                       {isMerchant ? 'Merchant Portal' : 'Personal Banking'}
                   </h1>
                   <p className="text-xl font-bold text-white text-braille">
                       {isMerchant ? 'Digital Next' : 'Kamal Perera'}
                   </p>
                </div>
            </div>
            
            <button className="p-3 rounded-2xl glass-panel hover:bg-white/10 transition-colors border-0 relative">
                <Bell size={20} className="text-white" />
                <span className="absolute top-3 right-3 w-2 h-2 bg-sun-orange rounded-full shadow-[0_0_8px_orange]"></span>
            </button>
        </header>

        {/* 3D Glass Toggle Switch */}
        <div className="px-8 py-2 z-20">
            <div className="p-1.5 rounded-3xl flex items-center justify-between relative bg-black/20 border border-white/5 shadow-inner">
                <button 
                    onClick={() => setAppMode(AppMode.PERSONAL)}
                    className={`flex-1 py-3 rounded-2xl text-[10px] font-extrabold tracking-widest flex items-center justify-center space-x-2 transition-all duration-300 z-10 ${!isMerchant ? 'bg-white/10 text-white shadow-glass-card border border-white/10' : 'text-slate-500 hover:text-slate-300'}`}
                >
                    <User size={14} />
                    <span>PERSONAL</span>
                </button>
                <button 
                    onClick={() => setAppMode(AppMode.MERCHANT)}
                    className={`flex-1 py-3 rounded-2xl text-[10px] font-extrabold tracking-widest flex items-center justify-center space-x-2 transition-all duration-300 z-10 ${isMerchant ? 'bg-sun-base text-sun-orange shadow-warm-led border border-sun-orange/20' : 'text-slate-500 hover:text-slate-300'}`}
                >
                    <LayoutGrid size={14} />
                    <span>MERCHANT</span>
                </button>
            </div>
        </div>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto relative z-10 scroll-smooth no-scrollbar pt-4">
            {isMerchant ? (
                <MerchantView sales={merchantSales} onNewSale={handleTransaction} />
            ) : (
                <PersonalView 
                    account={account} 
                    digitalCredit={digitalCredit}
                    transactions={transactions} 
                    onTransaction={handleTransaction}
                />
            )}
        </main>

        {/* Bottom Nav - Floating Glass Bar */}
        <div className="absolute bottom-8 left-0 w-full px-10 z-30">
            <nav className="h-20 rounded-[2.5rem] glass-panel flex justify-around items-center px-4 bg-sun-base/40 backdrop-blur-3xl border border-white/10 shadow-glass-card">
                 <button className={`p-4 rounded-full transition-all duration-300 ${!isMerchant ? 'bg-white/10 text-sun-cyan shadow-[0_0_15px_rgba(0,229,255,0.3)]' : 'text-slate-400 hover:text-white'}`}>
                     <LayoutGrid size={22} strokeWidth={2.5} />
                 </button>
                 <button className={`p-4 rounded-full transition-all duration-300 ${isMerchant ? 'text-slate-400' : 'text-slate-400 hover:text-white hover:scale-110'}`}>
                     <Shield size={22} strokeWidth={2.5} />
                 </button>
                 <button className={`p-4 rounded-full transition-all duration-300 ${isMerchant ? 'text-slate-400' : 'text-slate-400 hover:text-white hover:scale-110'}`}>
                     <CreditCard size={22} strokeWidth={2.5} />
                 </button>
            </nav>
        </div>

      </div>
    </AmbientWrapper>
  );
};

export default App;