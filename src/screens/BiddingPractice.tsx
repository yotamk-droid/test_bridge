import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, XCircle, Lightbulb, Brain } from 'lucide-react';
import { PlayingCard, Rank, Suit } from '../components/PlayingCard';
import { sounds } from '../lib/soundEngine';

interface BiddingPracticeProps {
  onBack: () => void;
}

export const BiddingPractice: React.FC<BiddingPracticeProps> = ({ onBack }) => {
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const [selectedBid, setSelectedBid] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string>('');

  const hand: { suit: Suit; rank: Rank; id: string }[] = [
    { suit: 'spades', rank: 'A', id: 'sA' },
    { suit: 'spades', rank: 'K', id: 'sK' },
    { suit: 'spades', rank: 'Q', id: 'sQ' },
    { suit: 'spades', rank: '8', id: 's8' },
    { suit: 'spades', rank: '4', id: 's4' },
    { suit: 'hearts', rank: 'K', id: 'hK' },
    { suit: 'hearts', rank: '3', id: 'h3' },
    { suit: 'diamonds', rank: '9', id: 'd9' },
    { suit: 'diamonds', rank: '7', id: 'd7' },
    { suit: 'diamonds', rank: '4', id: 'd4' },
    { suit: 'diamonds', rank: '2', id: 'd2' },
    { suit: 'clubs', rank: 'J', id: 'cJ' },
    { suit: 'clubs', rank: '5', id: 'c5' },
  ];

  const levels = [1, 2, 3, 4, 5, 6, 7];
  const suits = [
    { symbol: '♣', name: 'Clubs', color: 'text-slate-400' },
    { symbol: '♦', name: 'Diamonds', color: 'text-red-500' },
    { symbol: '♥', name: 'Hearts', color: 'text-red-500' },
    { symbol: '♠', name: 'Spades', color: 'text-slate-200' },
    { symbol: 'NT', name: 'No Trump', color: 'text-amber-500 font-bold tracking-tighter' },
  ];

  const [showExplanation, setShowExplanation] = useState(false);
  const [auctionState, setAuctionState] = useState<string[]>([]);

  React.useEffect(() => {
    let timeout1: NodeJS.Timeout, timeout2: NodeJS.Timeout, timeout3: NodeJS.Timeout;
    if (status === 'idle') {
      setAuctionState([]);
      timeout1 = setTimeout(() => setAuctionState(['Pass']), 600);
      timeout2 = setTimeout(() => setAuctionState(['Pass', '1NT']), 1200);
      timeout3 = setTimeout(() => setAuctionState(['Pass', '1NT', 'Pass']), 1800);
    }
    return () => {
      clearTimeout(timeout1); clearTimeout(timeout2); clearTimeout(timeout3);
    };
  }, [status]);

  const handleBidSubmit = (bid: string) => {
    sounds.playBidThud();
    setSelectedBid(bid);
    setShowExplanation(false);
    
    // Evaluate the bid
    if (bid === '4♠') {
      setStatus('success');
      setFeedback('Perfect! You have 13 High Card Points and a 5-card major. Since partner opened 1NT (15-17 points), you know you have enough for a Game contract. 4♠ is fast arrival to play.');
    } else if (bid === '2♥') {
      setStatus('success');
      setFeedback('Excellent! Jacoby Transfer. You are asking partner to bid 2♠, after which you will bid game. This hides the strong hand (partner) from the defenders.');
    } else if (bid === '3♠') {
      setStatus('error');
      setFeedback('Too timid! 3♠ would be invitational. You have 13 points, and partner has at least 15. That is minimum 28 points—plenty for game (25 needed).');
    } else if (bid.includes('NT')) {
      setStatus('error');
      setFeedback('You have a 5-card major (Spades). It is mathematically safer and higher-scoring to play in a major suit game (4♠) than in No Trump when you have an 8-card fit.');
    } else {
      setStatus('error');
      setFeedback(`The bid ${bid} doesn't quite fit your hand profile. Look at your strong 5-card Spade suit and your total point count (13 HCP).`);
    }
  };

  const clearBid = () => {
    sounds.playClick();
    setSelectedLevel(null);
    setSelectedBid(null);
    setStatus('idle');
    setFeedback('');
    setShowExplanation(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen w-full bg-slate-950 flex flex-col items-center justify-between overflow-hidden relative"
    >
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-full max-w-3xl h-full opacity-10 pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }}></div>

      <div className="w-full max-w-5xl mx-auto p-6 md:p-10 flex-1 flex flex-col relative z-10">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8 shrink-0">
          <button 
            onClick={() => { sounds.playClick(); onBack(); }}
            className="flex items-center gap-2 text-slate-400 hover:text-amber-500 transition-colors uppercase tracking-widest font-bold text-sm"
          >
            <ArrowLeft size={20} /> Back to Dashboard
          </button>
          
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-indigo-600/20 rounded-xl flex items-center justify-center shrink-0 border border-indigo-500/30">
               <Brain size={20} className="text-indigo-400" />
             </div>
             <span className="text-indigo-300 font-bold uppercase tracking-widest text-sm">Bidding Quiz</span>
          </div>
        </div>

        {/* Board Context & AI Coach Container */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1 mb-8 max-h-[400px]">
          
          {/* Table / Auction Record */}
          <div className="lg:col-span-2 bg-slate-900 border-2 border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col items-center justify-center relative">
            <h2 className="text-slate-500 font-bold uppercase tracking-widest text-sm absolute top-8 text-center w-full">The Auction</h2>
            
            <div className="grid grid-cols-4 gap-px bg-slate-800 border border-slate-800 rounded-xl overflow-hidden text-center text-lg w-full max-w-md shadow-inner mt-6">
              <div className="bg-slate-950 p-3 font-semibold text-slate-400">West</div>
              <div className="bg-slate-950 p-3 font-semibold text-slate-400">North</div>
              <div className="bg-slate-950 p-3 font-semibold text-slate-400">East</div>
              <div className="bg-amber-500/10 p-3 font-bold text-amber-500">South (You)</div>
              
              {/* Row 1 */}
              <div className="bg-slate-900 p-4 font-medium text-slate-300">
                {auctionState.length > 0 ? auctionState[0] : ''}
              </div>
              <div className="bg-slate-900 p-4 font-bold text-white text-xl">
                {auctionState.length > 1 ? auctionState[1] : ''}
              </div>
              <div className="bg-slate-900 p-4 font-medium text-slate-300">
                {auctionState.length > 2 ? auctionState[2] : ''}
              </div>
              <div className="bg-slate-900 p-4 font-bold text-amber-500 text-xl">
                 {selectedBid ? selectedBid : (auctionState.length === 3 ? <span className="animate-pulse">?</span> : '')}
              </div>
            </div>

            <div className="mt-8 text-center max-w-sm">
               <p className="text-slate-400 italic">North opens 1 No Trump, showing a balanced hand with 15-17 points.</p>
            </div>
          </div>

          {/* Feedback / Bidding Box */}
          <div className="bg-slate-900 border-2 border-slate-800 rounded-3xl p-6 md:p-8 flex flex-col shadow-2xl">
            
            <AnimatePresence mode="wait">
               {status === 'idle' ? (
                 <motion.div 
                   key="bidding-box"
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   exit={{ opacity: 0 }}
                   className="flex-1 flex flex-col"
                 >
                   <h3 className="text-white font-display font-semibold text-2xl mb-6 tracking-tight">Choose your Bid</h3>
                   
                   {/* Level Selector */}
                   <div className="flex flex-wrap gap-2 mb-6 justify-center">
                     {levels.map(level => (
                       <button
                         key={level}
                         onClick={() => { sounds.playClick(); setSelectedLevel(level); }}
                         className={`w-12 h-12 rounded-xl text-xl font-bold transition-colors border-2 ${
                           selectedLevel === level 
                             ? 'bg-amber-500 border-amber-500 text-slate-950'
                             : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-amber-500/50'
                         }`}
                       >
                         {level}
                       </button>
                     ))}
                   </div>

                   {/* Suit Selector */}
                   <div className="flex flex-wrap gap-2 justify-center mb-auto">
                     {suits.map(suit => (
                       <button
                         key={suit.name}
                         disabled={!selectedLevel || auctionState.length < 3}
                         onClick={() => handleBidSubmit(`${selectedLevel}${suit.symbol}`)}
                         className={`w-12 h-12 rounded-xl text-2xl font-bold transition-colors border-2 flex items-center justify-center ${suit.color} ${
                           !selectedLevel || auctionState.length < 3 
                             ? 'bg-slate-950 border-slate-800 opacity-50 cursor-not-allowed'
                             : 'bg-slate-950 border-slate-800 hover:border-amber-500/50 hover:bg-slate-800'
                         }`}
                       >
                         {suit.symbol}
                       </button>
                     ))}
                   </div>

                   <div className="flex justify-center gap-4 mt-8 pt-6 border-t border-slate-800">
                     <button disabled={auctionState.length < 3} onClick={() => handleBidSubmit('Pass')} className="px-6 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold tracking-wider uppercase border border-slate-700 disabled:opacity-50">Pass</button>
                     <button disabled={auctionState.length < 3} onClick={() => handleBidSubmit('X')} className="px-6 py-2 rounded-xl bg-red-950 hover:bg-red-900 text-red-500 font-bold tracking-wider uppercase border border-red-900 disabled:opacity-50">X</button>
                   </div>
                 </motion.div>
               ) : (
                 <motion.div
                   key="feedback"
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   className="flex-1 flex flex-col justify-center items-center text-center"
                 >
                   <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-2xl ${
                     status === 'success' ? 'bg-amber-500 shadow-amber-500/20' : 'bg-red-500 shadow-red-500/20'
                   }`}>
                     {status === 'success' ? <CheckCircle2 size={40} className="text-slate-950" /> : <XCircle size={40} className="text-slate-950" />}
                   </div>
                   
                   <h3 className="text-3xl font-display font-bold text-white mb-4">
                     {status === 'success' ? 'Brilliant!' : 'Not Quite'}
                   </h3>
                   
                   <p className="text-slate-300 text-lg leading-relaxed mb-8 font-medium">"{feedback}"</p>
                   
                   {status === 'error' && !showExplanation && (
                     <button 
                       onClick={() => { sounds.playClick(); setShowExplanation(true); }}
                       className="mb-8 flex items-center justify-center gap-2 px-6 py-2 bg-indigo-600/20 hover:bg-indigo-600 border border-indigo-500/50 hover:border-indigo-500 text-indigo-300 hover:text-white rounded-full font-bold uppercase tracking-wider text-xs transition-colors"
                     >
                       <Brain size={16} /> Explain my mistake
                     </button>
                   )}

                   <AnimatePresence>
                     {showExplanation && (
                       <motion.div 
                         initial={{ height: 0, opacity: 0 }}
                         animate={{ height: 'auto', opacity: 1 }}
                         className="bg-slate-800 text-left p-6 rounded-2xl border border-slate-700 w-full mb-8"
                       >
                          <div className="flex items-center gap-2 mb-3">
                            <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center">
                              <Brain size={16} className="text-white" />
                            </div>
                            <span className="font-bold text-white">AI Coach</span>
                          </div>
                          <p className="text-slate-300 leading-relaxed font-medium">
                            "You should open <strong className="text-white font-bold">1 Spade (or bid Jacoby Transfer)</strong> here because you have 5 spades and 13 High Card Points. When partner opens 1NT, they promise 15-17 points. This means your team has at least 28 points—more than the 25 required to jump straight to a Game-level contract!"
                          </p>
                       </motion.div>
                     )}
                   </AnimatePresence>

                   <button 
                     onClick={clearBid}
                     className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold uppercase tracking-wider text-sm transition-colors border border-slate-700"
                   >
                     Try Another Bid
                   </button>
                 </motion.div>
               )}
            </AnimatePresence>

          </div>
        </div>

      </div>

      {/* Spacing for Hand Area */}
      <div className="w-full bg-gradient-to-t from-slate-950 via-slate-900/90 to-transparent pt-12 pb-8 px-6 flex flex-col items-center relative z-20 shrink-0">
         <div className="absolute top-4 flex gap-6 text-sm">
           <span className="text-amber-500 font-bold tracking-widest uppercase bg-amber-500/10 px-4 py-1 rounded-full border border-amber-500/20">13 HCP</span>
           <span className="text-slate-400 font-bold tracking-widest uppercase bg-slate-800 px-4 py-1 rounded-full border border-slate-700">5 Spades</span>
         </div>
         <div className="flex justify-center -space-x-4 sm:-space-x-6 md:-space-x-8 hover:space-x-1 sm:hover:-space-x-2 transition-all duration-300 ease-out group mt-6">
           {hand.map((card, i) => (
             <div key={card.id} className="relative transition-transform duration-300 transform group-hover:-translate-y-6">
               <PlayingCard 
                 suit={card.suit} 
                 rank={card.rank} 
                 isInteractive={false}
               />
             </div>
           ))}
         </div>
      </div>
    </motion.div>
  );
};
