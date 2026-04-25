import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect } from 'react';
import { ArrowLeft, Mic, MessagesSquare, Settings, Info, ShieldCheck, Fingerprint, Activity } from 'lucide-react';
import { PlayingCard, Rank, Suit } from '../components/PlayingCard';
import { sounds } from '../lib/soundEngine';

interface SocialTableProps {
  onBack: () => void;
}

export const SocialTable: React.FC<SocialTableProps> = ({ onBack }) => {
  const [biddingPhase, setBiddingPhase] = useState(true);
  const [securityPhase, setSecurityPhase] = useState<'pledge' | 'game' | 'scanning' | 'verified'>('pledge');
  const [scanProgress, setScanProgress] = useState(0);

    const [tableTheme, setTableTheme] = useState('bg-slate-900 border-slate-800');
    const [reactions, setReactions] = useState<{ id: number, emoji: string, left: number }[]>([]);

    useEffect(() => {
      if (securityPhase === 'scanning') {
        const interval = setInterval(() => {
          setScanProgress(p => {
            if (p >= 100) {
              clearInterval(interval);
              setTimeout(() => setSecurityPhase('verified'), 500);
              return 100;
            }
            return p + Math.floor(Math.random() * 15) + 5;
          });
        }, 300);
        return () => clearInterval(interval);
      }
    }, [securityPhase]);

    const handlePledgeAgree = () => {
      sounds.playClick();
      setSecurityPhase('game');
    };

    const handleRunSecurityScan = () => {
      sounds.playClick();
      setSecurityPhase('scanning');
      setScanProgress(0);
    };

    const spawnReaction = (emoji: string) => {
      // Create sound or something, but stick to reactions.
      const id = Date.now();
      // Between 10% and 90%
      setReactions(prev => [...prev, { id, emoji, left: 10 + Math.random() * 80 }]);
      setTimeout(() => {
        setReactions(prev => prev.filter(r => r.id !== id));
      }, 2500);
    };


  const players = [
    { id: 'north', name: 'Sophia', position: 'top-4 left-1/2 -translate-x-1/2', color: 'bg-amber-500 text-slate-900', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop', isNS: true },
    { id: 'east', name: 'James', position: 'right-4 top-1/2 -translate-y-1/2', color: 'bg-slate-700 text-slate-200', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop', isNS: false },
    { id: 'west', name: 'Michael', position: 'left-4 top-1/2 -translate-y-1/2', color: 'bg-slate-700 text-slate-200', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop', isNS: false },
    { id: 'south', name: 'Priya (You)', position: 'bottom-40 left-1/2 -translate-x-1/2', color: 'bg-amber-500 text-slate-900', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop', isNS: true },
  ];

  const hand: { suit: Suit; rank: Rank; id: string }[] = [
    { suit: 'spades', rank: 'A', id: 'sA' },
    { suit: 'spades', rank: 'K', id: 'sK' },
    { suit: 'spades', rank: '8', id: 's8' },
    { suit: 'spades', rank: '3', id: 's3' },
    { suit: 'hearts', rank: 'Q', id: 'hQ' },
    { suit: 'hearts', rank: 'J', id: 'hJ' },
    { suit: 'hearts', rank: '7', id: 'h7' },
    { suit: 'hearts', rank: '6', id: 'h6' },
    { suit: 'clubs', rank: 'A', id: 'cA' },
    { suit: 'clubs', rank: 'Q', id: 'cQ' },
    { suit: 'clubs', rank: 'J', id: 'cJ' },
    { suit: 'clubs', rank: '9', id: 'c9' },
    { suit: 'clubs', rank: '6', id: 'c6' },
  ];

  const bids = ['1♣', '1♦', '1♥', '1♠', '1NT', '2♣', '2♦', '2♥', '2♠', '2NT', '3♣', '3♦', '3♥', '3♠', '3NT'];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="h-screen w-full bg-slate-950 flex flex-col overflow-hidden text-slate-200"
    >
      {/* Top Navigation Bar */}
      <div className="h-20 border-b border-slate-800 bg-slate-900/80 flex items-center justify-between px-10 z-30 shrink-0">
        <div className="flex items-center gap-6">
           <div className="flex items-center gap-4 text-white font-bold text-xl tracking-tight">
              <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-slate-950">
                <div className="w-4 h-4 border-[1.5px] border-slate-950 rotate-45"></div>
              </div>
              <span className="text-2xl uppercase tracking-tighter hidden sm:inline-block">GRAND SLAM</span>
           </div>
           
           <div className="hidden md:flex flex-col border-l border-slate-700 pl-6">
             <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Table 12</span>
             <span className="text-sm font-medium">Club Game</span>
           </div>
           
           <div className="hidden md:flex flex-col border-l border-slate-700 pl-6">
             <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Boards</span>
             <span className="text-sm font-medium">7 / 24</span>
           </div>
           
           <div className="hidden md:flex flex-col border-l border-slate-700 pl-6">
             <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Vulnerability</span>
             <span className="text-sm font-medium text-amber-500">None</span>
           </div>
        </div>
        
        <div className="flex items-center gap-2 sm:gap-4">
           <button className="p-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors flex flex-col items-center gap-1">
             <MessagesSquare size={20} />
             <span className="text-[10px] uppercase font-semibold hidden sm:block">Chat</span>
           </button>
           <button className="p-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors flex flex-col items-center gap-1">
             <Settings size={20} />
             <span className="text-[10px] uppercase font-semibold hidden sm:block">Settings</span>
           </button>
           <div className="w-px h-8 bg-slate-700 mx-2 hidden sm:block" />
           <button 
             onClick={() => { sounds.playClick(); onBack(); }}
             className="flex flex-col items-center gap-1 p-2 sm:p-3 text-red-400 hover:text-red-300 hover:bg-red-950/30 rounded-xl transition-colors"
           >
             <ArrowLeft size={20} />
             <span className="text-[10px] uppercase font-bold hidden sm:block">Leave Table</span>
           </button>
        </div>
      </div>

      {/* Main Play Area */}
      <div className="flex-1 relative flex flex-col items-center justify-center p-4">
        
        {/* Floating Reactions overlay */}
        <AnimatePresence>
          {reactions.map((r) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 1, y: 0, scale: 0.5 }}
              animate={{ opacity: 0, y: -300, scale: 1.5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.5, ease: "easeOut" }}
              className="absolute z-50 text-4xl sm:text-6xl pointer-events-none"
              style={{ left: `${r.left}%`, bottom: '15%' }}
            >
              {r.emoji}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* The Minimal Table Background */}
        <div className={`absolute inset-4 lg:inset-12 ${tableTheme} rounded-[3rem] sm:rounded-[4rem] shadow-2xl border-[4px] flex items-center justify-center overflow-hidden transition-colors duration-500`}>
          {/* subtle table texture */}
          <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.5' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }}></div>
          
          {/* Logo Watermark */}
          <div className="text-slate-800/40 font-bold text-6xl md:text-8xl flex items-center gap-6 pointer-events-none mb-12 tracking-tighter">
            GRAND SLAM
          </div>
        </div>

        {/* Video Chat Placeholders */}
        {players.map((p) => (
          <div key={p.id} className={`absolute ${p.position} z-20 hidden md:block`}>
            <div className="relative group perspective">
              <div className="w-40 sm:w-48 bg-slate-900 rounded-xl overflow-hidden border border-slate-700 shadow-2xl transition-transform transform group-hover:scale-105">
                <div className="relative h-28 sm:h-32 bg-slate-800">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
                  <div className="absolute bottom-2 right-2 bg-slate-900/80 p-1.5 rounded-full text-amber-500">
                    <Mic size={14} />
                  </div>
                </div>
                <div className="px-3 py-2 bg-slate-950 backdrop-blur border-t border-slate-800 flex justify-between items-center text-sm">
                   <div className="flex items-center gap-2 font-medium">
                     <span className={`w-5 h-5 flex items-center justify-center rounded text-[10px] font-bold ${p.color}`}>
                       {p.id.charAt(0).toUpperCase()}
                     </span>
                     <span className="truncate w-24">{p.name}</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Mobile Player Labels (when video is hidden) */}
        {players.map((p) => (
          <div key={`${p.id}-mob`} className={`absolute ${p.position} z-20 md:hidden`}>
             <div className="bg-slate-950/90 backdrop-blur px-4 py-2 rounded-full border border-slate-800 shadow-lg flex items-center gap-2">
                <span className={`w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-bold ${p.color}`}>
                   {p.id.charAt(0).toUpperCase()}
                </span>
                <span className="font-semibold text-sm">{p.name}</span>
             </div>
          </div>
        ))}

        {/* Bidding Box or Current Trick */}
        {biddingPhase ? (
          <div className="relative z-30 bg-slate-950/95 backdrop-blur border border-slate-800 rounded-3xl shadow-2xl p-6 md:p-8 w-full max-w-sm md:max-w-md mx-auto -translate-y-12">
            <h3 className="text-center font-bold text-lg mb-6 tracking-widest uppercase text-amber-500">Bidding Phase</h3>
            <div className="grid grid-cols-4 gap-px bg-slate-800 border border-slate-800 rounded-lg overflow-hidden mb-8 text-center text-sm">
              <div className="bg-slate-900 p-2 font-semibold">West</div>
              <div className="bg-slate-900 p-2 font-semibold">North</div>
              <div className="bg-slate-900 p-2 font-semibold">East</div>
              <div className="bg-amber-500/10 p-2 font-semibold text-amber-500">South</div>
              
              <div className="bg-slate-950 p-2">Pass</div>
              <div className="bg-slate-950 p-2 text-white font-medium">1♣</div>
              <div className="bg-slate-950 p-2">Pass</div>
              <div className="bg-amber-500/5 p-2 text-amber-500 font-bold">1NT</div>
              
              <div className="bg-slate-950 p-2 text-slate-600">-</div>
              <div className="bg-slate-950 p-2 text-slate-600">-</div>
              <div className="bg-slate-950 p-2 text-slate-600">-</div>
              <div className="bg-slate-950 p-2 text-amber-500 animate-pulse font-bold">?</div>
            </div>
            
            {/* Quick Demo Action to toggle out of bidding */}
             <button 
               onClick={() => { sounds.playBidThud(); setBiddingPhase(false); }}
               className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3 rounded-xl transition-colors shadow-lg"
             >
               Confirm Bid (Pass) & Start Play
             </button>
          </div>
        ) : (
          <div className="relative z-30 w-64 h-64 flex items-center justify-center -translate-y-12">
             {/* Center Cards - demo static layout */}
             <motion.div initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="absolute -translate-x-12"><PlayingCard suit="diamonds" rank="Q" isInteractive={false} /></motion.div>
             <motion.div initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="absolute -translate-y-8"><PlayingCard suit="spades" rank="10" isInteractive={false} /></motion.div>
             <motion.div initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="absolute translate-x-12"><PlayingCard suit="hearts" rank="4" isInteractive={false} /></motion.div>
          </div>
        )}

      </div>

      {/* Bottom Area: Controls & Hand */}
      <div className="bg-slate-900 border-t border-slate-800 p-4 md:p-6 pb-8 md:pb-10 flex flex-col z-40 relative">
        {/* Player's Hand */}
        <div className="flex justify-center -space-x-3 sm:-space-x-4 md:-space-x-5 lg:-space-x-6 hover:space-x-1 transition-all duration-300 group z-50 absolute bottom-32 left-1/2 -translate-x-1/2">
           {hand.map((card, i) => (
             <div onClick={() => sounds.playCardSnap()} key={card.id} className="relative transition-transform duration-300 transform group-hover:-translate-y-8 cursor-pointer">
               <PlayingCard suit={card.suit} rank={card.rank} />
             </div>
           ))}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-20">
          <div className="flex flex-col w-full md:w-auto">
             <span className="text-slate-400 text-sm font-semibold uppercase tracking-wider">Board 7</span>
             <span className="text-slate-500 text-xs">Dealer: South</span>
          </div>

          {/* Action Bar / Bidding Tray */}
          {biddingPhase ? (
            <div className="flex overflow-x-auto gap-2 pb-2 w-full md:w-auto md:pb-0 scrollbar-hide">
              <button className="min-w-[80px] bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 px-6 rounded-xl transition-colors border border-slate-700 flex-shrink-0 text-lg">
                Pass
              </button>
              <button className="min-w-[80px] bg-red-900/50 hover:bg-red-800 text-red-200 font-bold py-4 px-6 rounded-xl transition-colors border border-red-900 flex-shrink-0 text-lg">
                Dbl
              </button>
              <button className="min-w-[80px] bg-blue-900/50 hover:bg-blue-800 text-blue-200 font-bold py-4 px-6 rounded-xl transition-colors border border-blue-900 flex-shrink-0 text-lg relative group">
                <span className="opacity-50">3NT</span>
                {/* Simulated lock tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max bg-slate-800 text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">Not enough pts</div>
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 md:gap-6 mt-4 md:mt-0">
               {/* End of Tournament (Win Overlay Trigger) */}
               <div className="flex bg-slate-950 border border-slate-800 rounded-full p-1 shadow-inner gap-1">
                 <button onClick={() => spawnReaction('👏')} className="w-10 h-10 flex items-center justify-center hover:bg-slate-800 rounded-full text-xl transition-colors cursor-pointer">
                   👏
                 </button>
                 <button onClick={() => spawnReaction('🤔')} className="w-10 h-10 flex items-center justify-center hover:bg-slate-800 rounded-full text-xl transition-colors cursor-pointer">
                   🤔
                 </button>
                 <button onClick={() => spawnReaction('😲')} className="w-10 h-10 flex items-center justify-center hover:bg-slate-800 rounded-full text-xl transition-colors cursor-pointer">
                   😲
                 </button>
               </div>
               
               <div className="w-px h-8 bg-slate-700 hidden sm:block" />

               {/* Theme Switcher */}
               <div className="flex gap-2">
                 <button onClick={() => setTableTheme('bg-slate-900 border-slate-800')} className={`w-8 h-8 rounded-full bg-slate-900 border-2 ${tableTheme.includes('slate-900') ? 'border-amber-500' : 'border-slate-700'} shadow-md`} title="Classic Dark" />
                 <button onClick={() => setTableTheme('bg-emerald-950 border-emerald-900')} className={`w-8 h-8 rounded-full bg-emerald-950 border-2 ${tableTheme.includes('emerald') ? 'border-amber-500' : 'border-slate-700'} shadow-md`} title="Felt Green" />
                 <button onClick={() => setTableTheme('bg-blue-950 border-blue-900')} className={`w-8 h-8 rounded-full bg-blue-950 border-2 ${tableTheme.includes('blue') ? 'border-amber-500' : 'border-slate-700'} shadow-md`} title="Royal Blue" />
               </div>

               <div className="w-px h-8 bg-slate-700 hidden sm:block" />
               
               <button 
                 onClick={handleRunSecurityScan}
                 className="flex items-center gap-2 text-emerald-500 hover:text-emerald-400 hover:bg-emerald-950/30 transition-colors px-4 py-2 rounded-full border border-emerald-900/50"
               >
                 <ShieldCheck size={20} />
                 <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider hidden sm:block">Run EDGAR Scan</span>
               </button>
            </div>
          )}

          <div className="flex items-center gap-6 bg-slate-800/50 p-4 rounded-xl border border-slate-700 w-full lg:w-auto justify-center mt-4 md:mt-0">
            <div className="text-center">
              <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">N / S</div>
              <div className="text-xl font-bold text-white">420</div>
            </div>
            <div className="w-px h-8 bg-slate-700" />
            <div className="text-center">
              <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">E / W</div>
              <div className="text-xl font-bold text-white">310</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Security Modals */}
      <AnimatePresence>
        {securityPhase === 'pledge' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[100] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
          >
             <div className="bg-slate-900 border-2 border-slate-800 p-8 md:p-12 rounded-[2rem] max-w-xl text-center shadow-2xl relative overflow-hidden">
                <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-8 border-4 border-emerald-500/20">
                  <ShieldCheck size={40} className="text-emerald-500" />
                </div>
                <h2 className="text-3xl font-display font-bold text-white mb-4">Fair Play Pledge</h2>
                <p className="text-slate-300 text-lg leading-relaxed mb-8">
                  Bridge is a game of honor. By joining this table, you commit to upholding the highest standards of integrity. Our EDGAR Anti-Cheat engine secures this environment to ensure fair competition.
                </p>
                <button 
                  onClick={handlePledgeAgree}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-lg py-4 rounded-xl transition-all shadow-lg shadow-emerald-500/20"
                >
                  I Agree, Enter Game
                </button>
             </div>
          </motion.div>
        )}

        {(securityPhase === 'scanning' || securityPhase === 'verified') && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[100] bg-slate-950/95 backdrop-blur-lg flex flex-col items-center justify-center p-4"
          >
             {securityPhase === 'scanning' ? (
                <div className="w-full max-w-2xl text-center">
                  <div className="relative w-32 h-32 mx-auto mb-8">
                     <div className="absolute inset-0 border-4 border-slate-800 rounded-full"></div>
                     <div className="absolute inset-0 border-4 border-amber-500 rounded-full border-t-transparent animate-spin"></div>
                     <div className="absolute inset-0 flex items-center justify-center">
                       <Fingerprint size={48} className="text-amber-500 animate-pulse" />
                     </div>
                  </div>
                  <h2 className="text-3xl font-display font-bold text-white mb-2">EDGAR Security Scan</h2>
                  <p className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-12">Analyzing session telemetry...</p>
                  
                  {/* Progress Bar */}
                  <div className="w-full h-4 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-amber-500 to-orange-500"
                      style={{ width: `${scanProgress}%` }}
                    />
                  </div>
                  <div className="text-slate-500 mt-4 font-mono">{scanProgress}% COMPLETE</div>
                </div>
             ) : (
                <div className="w-full max-w-xl text-center bg-slate-900/50 p-12 rounded-[3rem] border border-emerald-500/30">
                  <div className="w-32 h-32 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(16,185,129,0.3)]">
                    <ShieldCheck size={64} className="text-white" />
                  </div>
                  <h2 className="text-4xl font-bold text-white mb-4">Verified Fair Play</h2>
                  <p className="text-emerald-400 text-lg mb-8 uppercase tracking-widest font-bold text-sm">Security Audit Passed</p>
                  <button 
                    onClick={() => { sounds.playClick(); setSecurityPhase('game'); }}
                    className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold uppercase tracking-wider transition-colors border border-slate-700"
                  >
                    Return to Table
                  </button>
                </div>
             )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
