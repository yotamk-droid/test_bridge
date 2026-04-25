import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';
import { ArrowLeft, Check, Zap, CreditCard, ShieldCheck } from 'lucide-react';
import { sounds } from '../lib/soundEngine';

interface StoreProps {
  onBack: () => void;
}

export const Store: React.FC<StoreProps> = ({ onBack }) => {
  const [autoRefill, setAutoRefill] = useState(true);

  const packages = [
    {
      name: 'Bronze',
      price: '$9.99',
      entries: '10',
      color: 'bg-orange-700',
      border: 'border-orange-800',
      shadow: 'shadow-orange-900/20',
      popular: false,
    },
    {
      name: 'Silver',
      price: '$19.99',
      entries: '25',
      color: 'bg-slate-300 text-slate-900',
      border: 'border-slate-400',
      shadow: 'shadow-slate-300/20',
      popular: true,
    },
    {
      name: 'Gold',
      price: '$49.99',
      entries: '75',
      color: 'bg-amber-400 text-slate-950',
      border: 'border-amber-500',
      shadow: 'shadow-amber-500/20',
      popular: false,
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen w-full bg-slate-950 flex flex-col p-6 sm:p-10 text-slate-100 font-sans overflow-y-auto"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <button 
            onClick={() => { sounds.playClick(); onBack(); }}
            className="flex items-center gap-2 text-slate-400 hover:text-amber-500 transition-colors uppercase tracking-widest font-bold text-sm"
          >
            <ArrowLeft size={20} /> Back to Dashboard
          </button>
          <div className="flex items-center gap-2 text-emerald-400 text-sm font-bold tracking-widest uppercase">
            <ShieldCheck size={18} /> Secure Checkout
          </div>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Tournament Entries & Credits</h1>
          <p className="text-xl text-slate-400 font-medium">Get ready for the next NABC or weekend club game.</p>
        </div>

        {/* Auto-Refill Toggle */}
        <div className="max-w-md mx-auto mb-16">
          <div 
            className={`cursor-pointer rounded-2xl p-6 border-2 transition-all flex items-center justify-between ${
              autoRefill ? 'bg-indigo-950/40 border-indigo-500/50 shadow-lg shadow-indigo-500/20' : 'bg-slate-900 border-slate-800'
            }`}
            onClick={() => { sounds.playClick(); setAutoRefill(!autoRefill); }}
          >
            <div className="flex flex-col">
              <span className="font-bold text-lg text-white flex items-center gap-2">
                Enable Auto-Refill {autoRefill && <Zap size={18} className="text-amber-400" />}
              </span>
              <span className={`text-sm ${autoRefill ? 'text-indigo-300' : 'text-slate-500'}`}>
                Never run out of entries. <strong>Get 10% Extra Bonus!</strong>
              </span>
            </div>
            {/* Toggle Switch */}
            <div className={`w-14 h-8 rounded-full p-1 transition-colors ${autoRefill ? 'bg-indigo-500' : 'bg-slate-700'}`}>
              <motion.div 
                layout
                className="w-6 h-6 bg-white rounded-full shadow-md"
                animate={{ x: autoRefill ? 24 : 0 }}
              />
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-3xl p-8 flex flex-col items-center text-center border-2 transition-transform hover:-translate-y-2 ${
                pkg.popular ? 'bg-slate-900 border-indigo-500 shadow-2xl shadow-indigo-500/20 md:-mt-4 md:mb-4' : 'bg-slate-900 border-slate-800 shadow-xl'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-500 text-white font-bold uppercase tracking-widest text-xs px-4 py-1 rounded-full shadow-lg">
                  Most Popular
                </div>
              )}
              
              <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-xl ${pkg.color} ${pkg.border}`}>
                 <CreditCard size={32} className={pkg.name === 'Silver' ? 'text-slate-900' : 'text-white'} />
              </div>

              <h2 className="text-2xl font-bold text-white mb-2">{pkg.name}</h2>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-5xl font-display font-medium text-white tracking-tight">{pkg.price}</span>
              </div>

              <div className="w-full h-px bg-slate-800 mb-6" />

              <ul className="w-full flex-1 space-y-4 mb-8">
                <li className="flex items-center gap-3 text-slate-300">
                  <Check size={20} className="text-emerald-500" />
                  <span><strong>{pkg.entries}</strong> Tournament Entries</span>
                </li>
                {autoRefill && (
                  <li className="flex items-center gap-3 text-amber-400 font-medium">
                    <Zap size={20} className="text-amber-500" />
                    <span>+ {Math.floor(parseInt(pkg.entries) * 0.1)} Bonus Entries</span>
                  </li>
                )}
                <li className="flex items-center gap-3 text-slate-400">
                  <Check size={20} className="text-emerald-500" />
                  <span>Valid for any ACBL event</span>
                </li>
              </ul>

              <button 
                onClick={() => sounds.playClick()}
                className={`w-full py-4 rounded-xl font-bold uppercase tracking-wider transition-colors ${
                  pkg.popular 
                    ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/30' 
                    : 'bg-slate-800 hover:bg-slate-700 text-white'
                }`}
              >
                Select {pkg.name}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
