import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle2, MessageSquare, Lightbulb, Trophy } from 'lucide-react';
import { PlayingCard, Rank, Suit } from '../components/PlayingCard';
import { sounds } from '../lib/soundEngine';

interface TutorialProps {
  onBack: () => void;
}

export const Tutorial: React.FC<TutorialProps> = ({ onBack }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [phase, setPhase] = useState<'waiting' | 'success' | 'completed'>('waiting');
  const [playedCards, setPlayedCards] = useState<string[]>([]);

  useEffect(() => {
    // Play a gentle shuffle when the tutorial starts
    sounds.playShuffle();
  }, []);

  const hand: { suit: Suit; rank: Rank; id: string }[] = [
    { suit: 'spades', rank: 'A', id: 'sA' },
    { suit: 'spades', rank: 'K', id: 'sK' },
    { suit: 'spades', rank: 'Q', id: 'sQ' },
    { suit: 'spades', rank: 'J', id: 'sJ' },
    { suit: 'hearts', rank: '10', id: 'h10' },
    { suit: 'hearts', rank: '8', id: 'h8' },
    { suit: 'hearts', rank: '4', id: 'h4' },
    { suit: 'clubs', rank: 'A', id: 'cA' },
    { suit: 'clubs', rank: 'Q', id: 'cQ' },
    { suit: 'clubs', rank: '9', id: 'c9' },
    { suit: 'diamonds', rank: '6', id: 'd6' },
    { suit: 'diamonds', rank: '3', id: 'd3' },
    { suit: 'diamonds', rank: '2', id: 'd2' },
  ];

  const lessonsData = [
    {
      title: 'Winning the Trick',
      subtitle: 'Playing Your Ace',
      desc: 'Learn how to win tricks by playing high cards at the right time.',
      coachHtml: 'Try playing your <strong>Ace of Spades</strong> here to capture the trick.',
      targetId: 'sA',
      table: [
        { suit: 'diamonds' as Suit, rank: '10' as Rank, position: 'west', translate: '-translate-x-12 sm:-translate-x-16' },
        { suit: 'hearts' as Suit, rank: '7' as Rank, position: 'north', translate: '-translate-y-8 sm:-translate-y-12' },
        { suit: 'clubs' as Suit, rank: '4' as Rank, position: 'east', translate: 'translate-x-12 sm:translate-x-16' },
      ],
      tip: 'Playing a higher card than any played so far wins the trick, assuming no trumps are played.',
      successTitle: 'Trick Won!',
      successText: 'Excellent job. You secured the trick with the highest card.',
    },
    {
      title: 'Drawing Trumps',
      subtitle: 'Clearing Out Opponents',
      desc: 'Spades are trumps. Draw out the opponents\' remaining spades so they can\'t trump your other suits.',
      coachHtml: 'Now play your <strong>King of Spades</strong> to draw out their remaining trumps.',
      targetId: 'sK',
      table: [], // Empty table because user is leading
      tip: 'When you hold strong trumps, it is usually best to "draw" the opponents\' trumps early.',
      successTitle: 'Trumps Drawn!',
      successText: 'Perfect! You successfully pulled the last trumps from the opponents.',
    },
    {
      title: 'Establishing a Suit',
      subtitle: 'Winning with Secondary Suits',
      desc: 'Trumps are drawn. Now, play your strong Clubs to guarantee extra tricks.',
      coachHtml: 'Lead your <strong>Ace of Clubs</strong>. Establishing this suit will give you more tricks.',
      targetId: 'cA',
      table: [], 
      tip: 'If trumps are gone, your high cards in side suits are guaranteed winners.',
      successTitle: 'Lesson Complete!',
      successText: 'Brilliant! You have mastered the fundamentals of trick taking.',
    }
  ];

  const currentLesson = lessonsData[currentStep] || lessonsData[0];
  const activeHand = hand.filter(card => !playedCards.includes(card.id));

  const handleCardClick = (cardId: string) => {
    if (phase === 'waiting' && cardId === currentLesson.targetId) {
      sounds.playCardSnap();
      setPhase('success');
    } else {
      sounds.playClick();
    }
  };

  const handleNextLesson = () => {
    sounds.playClick();
    setPlayedCards([...playedCards, currentLesson.targetId]);
    if (currentStep < lessonsData.length - 1) {
      sounds.playShuffle();
      setCurrentStep(currentStep + 1);
      setPhase('waiting');
    } else {
      setPhase('completed');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="h-screen w-full flex flex-col md:flex-row bg-[#0b1120] overflow-hidden"
    >
      {/* Sidebar - Progress & Steps */}
      <div className="w-full md:w-80 lg:w-96 bg-slate-950 border-r border-slate-800 flex flex-col z-20 shadow-2xl shrink-0">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-amber-500 font-semibold text-sm tracking-widest uppercase mb-1">Tutorial: Part {currentStep + 1}</h2>
            <h1 className="text-3xl font-light italic text-white">{currentLesson.subtitle}</h1>
          </div>
        </div>
        
        <div className="p-6 flex-1 overflow-y-auto">
          <p className="text-slate-400 text-lg mb-8 leading-relaxed italic">
            {currentLesson.desc}
          </p>
          
          <div className="space-y-6">
            {/* Steps Timeline */}
            <div className="relative pl-4 border-l-2 border-slate-800 space-y-6">
              {lessonsData.map((lesson, i) => {
                const isDone = i < currentStep || phase === 'completed';
                const isActive = i === currentStep && phase !== 'completed';
                
                return (
                  <div key={i} className="relative">
                    <div className={`absolute -left-[23px] bg-slate-950 rounded-full w-6 h-6 flex items-center justify-center border-2 
                      ${isDone ? 'border-amber-500 text-amber-500' : isActive ? 'border-amber-400 text-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.3)]' : 'border-slate-800 text-slate-700'}
                    `}>
                      {isDone ? <CheckCircle2 size={16} /> : <span className="text-xs font-bold">{i + 1}</span>}
                    </div>
                    <span className={`text-lg ml-3 block ${isDone ? 'text-slate-500' : isActive ? 'text-amber-400 font-bold' : 'text-slate-600'}`}>
                      {lesson.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-slate-800">
           <button 
            onClick={() => { sounds.playClick(); onBack(); }}
            className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-500 hover:text-amber-500 text-slate-400 font-medium transition-all text-lg"
          >
            <ArrowLeft size={24} /> Back to Lobby
          </button>
        </div>
      </div>

      {/* Main Table Area */}
      <div className="flex-1 flex flex-col relative bg-slate-900">
         {/* Felt Texture Overlay */}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none" 
             style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
        </div>

        {/* Top/Right Content Area (Coach & Table) */}
        <div className="flex-1 flex flex-col lg:flex-row relative z-10 p-4 lg:p-8 overflow-hidden h-full">
          
          {/* Green Table Play Area */}
          <div className="flex-1 rounded-3xl bg-transparent flex items-center justify-center relative min-h-[400px]">
            {/* Player Indicator Badges */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-slate-950/80 backdrop-blur px-8 py-2 rounded-full text-slate-400 font-semibold border border-slate-800 shadow-xl">North (AI)</div>
            <div className="absolute left-4 top-1/2 -translate-y-1/2 bg-slate-950/80 backdrop-blur px-8 py-2 rounded-full text-slate-400 font-semibold border border-slate-800 shadow-xl -rotate-90 origin-center">West (AI)</div>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-slate-950/80 backdrop-blur px-8 py-2 rounded-full text-slate-400 font-semibold border border-slate-800 shadow-xl rotate-90 origin-center">East (AI)</div>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-amber-500 backdrop-blur px-8 py-2 rounded-full text-slate-950 font-bold shadow-xl">You to play</div>

            {/* Trick Drop Zone */}
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 flex items-center justify-center">
               {/* Center marker */}
               <div className="absolute w-20 h-28 border-2 border-slate-700/50 border-dashed rounded-lg flex items-center justify-center">
                 <span className="text-slate-700/50 text-4xl">♣</span>
               </div>
               
               {/* Cards already played to trick */}
               {currentLesson.table.map((card, i) => (
                 <motion.div 
                   key={`${currentStep}-${i}`} 
                   className={`absolute ${card.translate}`}
                   initial={{ opacity: 0, scale: 0.8 }}
                   animate={{ opacity: 1, scale: 1 }}
                   transition={{ delay: 0.2 * i }}
                 >
                   <PlayingCard suit={card.suit} rank={card.rank} isInteractive={false} />
                 </motion.div>
               ))}
               
               {/* Player's card entering the trick */}
               <AnimatePresence>
                 {(phase === 'success' || phase === 'completed') && (
                   <motion.div
                    initial={{ y: 200, opacity: 0, scale: 1.5 }}
                    animate={{ y: 20, opacity: 1, scale: 1, zIndex: 50 }}
                    className="absolute"
                   >
                     <PlayingCard 
                       suit={hand.find(c => c.id === currentLesson.targetId)?.suit || 'spades'} 
                       rank={hand.find(c => c.id === currentLesson.targetId)?.rank || 'A'} 
                       isInteractive={false} 
                     />
                   </motion.div>
                 )}
               </AnimatePresence>
            </div>
          </div>

          {/* AI Coach Sidebar (Inside table view) */}
          <div className="w-full lg:w-80 lg:ml-6 mt-6 lg:mt-0 flex flex-col gap-4">
             <div className="bg-white rounded-3xl p-6 shadow-2xl relative overflow-visible flex-shrink-0">
               {/* Avatar */}
               <div className="absolute -top-6 left-6 w-16 h-16 rounded-full border-4 border-slate-900 overflow-hidden bg-indigo-600">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Coach" alt="Coach Avatar" className="w-full h-full object-cover" />
               </div>
               
               <div className="mt-8">
                 <h3 className="text-slate-900 font-bold flex items-center gap-2 mb-4">
                   {phase === 'waiting' && <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />}
                   {phase === 'completed' ? 'Training Complete' : 'AI Coach Suggestion'}
                 </h3>
                 
                 <AnimatePresence mode="wait">
                   {phase === 'waiting' && (
                     <motion.div
                       key="waiting"
                       initial={{ opacity: 0, x: 20 }}
                       animate={{ opacity: 1, x: 0 }}
                       exit={{ opacity: 0, x: -20 }}
                       className="text-lg text-slate-600 italic"
                       dangerouslySetInnerHTML={{ __html: `"${currentLesson.coachHtml}"` }}
                     />
                   )}
                   {phase === 'success' && (
                     <motion.div
                       key="success"
                       initial={{ opacity: 0, scale: 0.9 }}
                       animate={{ opacity: 1, scale: 1 }}
                       exit={{ opacity: 0 }}
                       className="text-center"
                     >
                        <div className="mx-auto w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-white mb-4 shadow-lg shadow-indigo-600/30">
                          <CheckCircle2 size={40} />
                        </div>
                        <h4 className="text-xl font-bold text-slate-900 mb-2">{currentLesson.successTitle}</h4>
                        <p className="text-slate-600 mb-6 italic">"{currentLesson.successText}"</p>
                        <button 
                          onClick={handleNextLesson}
                          className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-lg shadow-lg transition-colors flex items-center justify-center gap-2"
                        >
                          {currentStep < lessonsData.length - 1 ? 'Next Lesson' : 'Finish Tutorial'} <ArrowLeft size={20} className="rotate-180" />
                        </button>
                     </motion.div>
                   )}
                   {phase === 'completed' && (
                     <motion.div
                       key="completed"
                       initial={{ opacity: 0, scale: 0.9 }}
                       animate={{ opacity: 1, scale: 1 }}
                       className="text-center"
                     >
                        <div className="mx-auto w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center text-slate-900 mb-4 shadow-lg shadow-amber-500/30">
                          <Trophy size={32} className="fill-current" />
                        </div>
                        <h4 className="text-xl font-bold text-slate-900 mb-2">Bridge Ready!</h4>
                        <p className="text-slate-600 mb-6 italic">"You are all set to play your first full game online. Good luck Margaret!"</p>
                        <button 
                          onClick={() => { sounds.playClick(); onBack(); }}
                          className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl font-bold text-lg shadow-lg transition-colors flex items-center justify-center gap-2"
                        >
                          Return to Lobby
                        </button>
                     </motion.div>
                   )}
                 </AnimatePresence>
               </div>
             </div>

             {/* Tip Box */}
             <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 flex gap-4 text-slate-400">
                <Lightbulb className="text-amber-500 shrink-0" size={28} />
                <p className="text-base leading-relaxed italic">
                  <strong className="text-white block mb-1 not-italic">Tip:</strong>
                  {currentLesson.tip}
                </p>
             </div>
          </div>
        </div>

        {/* Player's Hand Container */}
        <div className="relative z-20 pb-4 pt-8 px-4 sm:px-8 bg-gradient-to-t from-slate-950 via-slate-900/90 to-transparent flex justify-center">
           <div className="flex -space-x-4 sm:-space-x-6 md:-space-x-8 hover:space-x-1 sm:hover:-space-x-2 transition-all duration-300 ease-out group">
             {activeHand.map((card, i) => {
               const isTarget = card.id === currentLesson.targetId;
               const isHidden = (phase === 'success' || phase === 'completed') && isTarget;
               
               if (isHidden) return null;

               return (
                 <div key={card.id} className="relative transition-transform duration-300 transform group-hover:-translate-y-4">
                   <PlayingCard 
                     suit={card.suit} 
                     rank={card.rank} 
                     isHighlighted={isTarget && phase === 'waiting'}
                     onClick={() => handleCardClick(card.id)}
                   />
                 </div>
               );
             })}
           </div>
        </div>
      </div>
    </motion.div>
  );
};
