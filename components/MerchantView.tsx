import React, { useState } from 'react';
import { Transaction } from '../types';
import { LankaQR } from '../services/lankaQR';
import { QrCode, Share2, Activity, CheckCircle, Clock, Zap } from 'lucide-react';

interface MerchantViewProps {
  sales: Transaction[];
  onNewSale?: (tx: Transaction) => void;
}

const MerchantView: React.FC<MerchantViewProps> = ({ sales, onNewSale }) => {
  const [amount, setAmount] = useState<string>('');
  const [generatedQR, setGeneratedQR] = useState<string | null>(null);
  const [status, setStatus] = useState<'ONLINE' | 'OFFLINE'>('ONLINE');
  const [simulating, setSimulating] = useState(false);

  const handleGenerate = () => {
    if (!amount) return;
    const qrString = LankaQR.generate("1234567890", amount);
    setGeneratedQR(qrString);
  };

  const simulateIncomingPayment = () => {
     if(!onNewSale) return;
     setSimulating(true);
     setTimeout(() => {
         const randomAmount = Math.floor(Math.random() * 5000) + 100;
         onNewSale({
             id: '', date: '', description: 'QR Payment', amount: randomAmount, type: 'CREDIT', status: 'SUCCESS', category: 'QR'
         });
         setSimulating(false);
     }, 2000);
  };

  const totalSales = sales.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="flex flex-col h-full text-slate-200 pb-32">
      {/* Merchant Status Header */}
      <div className="p-8 pb-4 z-10">
        <div className="flex justify-between items-center mb-8">
           <div>
               <p className="text-sun-orange text-[10px] font-extrabold tracking-[0.2em] uppercase mb-1 drop-shadow-[0_0_5px_rgba(255,158,128,0.5)]">Merchant B2U</p>
               <h1 className="text-xl font-bold text-white text-braille">Keells - Union Place</h1>
           </div>
           
           {/* Active Status Button with Warm LED Glow */}
           <button 
             onClick={() => setStatus(s => s === 'ONLINE' ? 'OFFLINE' : 'ONLINE')}
             className={`flex items-center space-x-3 px-4 py-2 rounded-2xl text-[10px] font-extrabold tracking-wider transition-all border ${status === 'ONLINE' ? 'bg-sun-orange/10 border-sun-orange/30 shadow-warm-led text-sun-orange' : 'bg-white/5 border-white/5 text-slate-500'}`}
           >
             <div className={`w-2 h-2 rounded-full ${status === 'ONLINE' ? 'bg-sun-orange shadow-[0_0_10px_orange] animate-pulse' : 'bg-slate-600'}`}></div>
             <span>{status}</span>
           </button>
        </div>

        {/* Daily Summary - Glass Panel */}
        <div className="rounded-[2.5rem] p-8 glass-panel bg-gradient-to-br from-white/5 to-transparent flex justify-between items-center relative overflow-hidden">
            <div>
                <p className="text-slate-400 text-[10px] font-extrabold tracking-widest uppercase mb-2">Today's Sales</p>
                <h2 className="text-3xl font-mono font-bold text-white tracking-tighter text-braille drop-shadow-lg">LKR {totalSales.toLocaleString()}</h2>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-sun-orange/10 border border-sun-orange/20 flex items-center justify-center text-sun-orange shadow-[0_0_15px_rgba(255,158,128,0.2)]">
                <Activity size={24} />
            </div>
        </div>
      </div>

      {/* Dynamic QR Generator Section */}
      <div className="px-8 flex-1 overflow-y-auto no-scrollbar">
        {!generatedQR ? (
          <div className="space-y-8">
            <div className="p-8 rounded-[2.5rem] glass-panel text-center relative bg-black/20">
               
               <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-6 text-sun-orange border border-white/5 shadow-glass-inset">
                  <QrCode size={36} strokeWidth={2} className="drop-shadow-[0_0_8px_rgba(255,158,128,0.6)]" />
               </div>
               <h3 className="text-lg font-bold text-white mb-2">Dynamic QR</h3>
               
               <div className="relative mb-8 mt-6">
                 <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                   <span className="text-slate-500 text-xs font-extrabold tracking-widest">LKR</span>
                 </div>
                 <input
                   type="number"
                   value={amount}
                   onChange={(e) => setAmount(e.target.value)}
                   className="block w-full pl-16 pr-6 py-6 bg-black/30 border border-white/5 rounded-3xl text-white placeholder-slate-600 focus:outline-none focus:border-sun-orange/40 focus:bg-black/50 text-2xl font-bold transition-all"
                   placeholder="0.00"
                 />
               </div>

               <button 
                onClick={handleGenerate}
                disabled={!amount}
                className="w-full bg-sun-base border border-sun-orange/20 text-sun-orange font-extrabold py-5 rounded-2xl shadow-warm-led hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center"
               >
                 GENERATE CODE
               </button>
            </div>
            
            {/* Simulation Tool for Demo */}
            <div>
                <button 
                    onClick={simulateIncomingPayment}
                    disabled={simulating}
                    className="w-full py-4 rounded-2xl glass-panel hover:bg-white/5 text-slate-500 text-xs font-bold tracking-wider flex items-center justify-center space-x-2 transition-all uppercase border border-white/5"
                >
                    {simulating ? <span className="animate-pulse text-sun-orange">Processing...</span> : <><Zap size={14}/><span>Simulate Payment</span></>}
                </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center animate-fade-in">
            <div className="bg-white p-6 rounded-[2.5rem] shadow-warm-led mb-10 w-full max-w-xs aspect-square flex items-center justify-center relative">
                 <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(generatedQR)}`} 
                    alt="LankaQR" 
                    className="w-full h-full object-contain mix-blend-multiply opacity-90"
                 />
            </div>
            
            <div className="flex space-x-6 w-full">
                <button 
                    onClick={() => setGeneratedQR(null)}
                    className="flex-1 glass-panel hover:bg-white/10 text-slate-400 py-5 rounded-3xl font-extrabold text-xs tracking-wider uppercase transition-all"
                >
                    New Sale
                </button>
                <button className="flex-1 bg-sun-orange/10 border border-sun-orange/30 text-sun-orange shadow-warm-led py-5 rounded-3xl font-extrabold text-xs tracking-wider uppercase flex items-center justify-center space-x-2 transition-all">
                    <Share2 size={18} />
                    <span>Share</span>
                </button>
            </div>
          </div>
        )}

        {/* Recent Activity List */}
        <div className="mt-10">
            <h3 className="text-slate-500 text-[10px] font-extrabold uppercase mb-6 tracking-[0.2em]">Activity Log</h3>
            <div className="space-y-4">
                {sales.map((sale) => (
                    <div key={sale.id} className="glass-panel p-5 rounded-3xl flex items-center justify-between border-0 bg-white/5">
                        <div className="flex items-center space-x-4">
                            <div className="text-emerald-400 bg-emerald-400/10 p-3 rounded-2xl">
                                <CheckCircle size={18} />
                            </div>
                            <div>
                                <p className="text-slate-300 font-bold text-sm">Payment Received</p>
                                <p className="text-slate-500 text-[10px] flex items-center mt-1 font-mono">
                                    <Clock size={10} className="mr-1"/> {new Date(sale.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                </p>
                            </div>
                        </div>
                        <span className="text-emerald-400 font-mono font-bold tracking-tight text-sm drop-shadow-[0_0_5px_rgba(16,185,129,0.5)]">+ {sale.amount}</span>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default MerchantView;