import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Layers, Users, Gavel, Trophy } from 'lucide-react';
import { sounds } from '../lib/soundEngine';

interface LearnBasicsProps {
  onBack: () => void;
}

const slides = [
  {
    id: 'intro',
    icon: <Users size={64} className="text-amber-500" />,
    title: 'Welcome to Bridge',
    content: 'Bridge is a trick-taking card game using a standard 52-card deck. It is played by four players in two competing partnerships, sitting opposite each other around a table (North/South vs. East/West).',
    bullets: [
      'Four players, two partnerships.',
      'Partners sit across from each other.',
      'Communication is done entirely through the game mechanics.'
    ]
  },
  {
    id: 'deck',
    icon: <Layers size={64} className="text-amber-500" />,
    title: 'The Deck & Suits',
    content: 'The cards rank from highest to lowest: Ace, King, Queen, Jack, 10, 9, 8, 7, 6, 5, 4, 3, 2. There are four suits, divided into Majors and Minors.',
    bullets: [
      'Majors: Spades (♠) and Hearts (♥) — score higher.',
      'Minors: Diamonds (♦) and Clubs (♣) — score lower.',
      'In bidding, suits are ranked: Spades (highest) > Hearts > Diamonds > Clubs (lowest).'
    ]
  },
  {
    id: 'bidding',
    icon: <Gavel size={64} className="text-amber-500" />,
    title: 'The Auction (Bidding)',
    content: 'Before cards are played, there is an auction to determine the "contract". A bid specifies a number of tricks the partnership guarantees to win, and the trump suit (or No Trump).',
    bullets: [
      'Bids look like "1♠" (commit to winning 7 tricks with Spades as trumps).',
      'The highest bid becomes the contract.',
      'The pair winning the auction are the "Declarers", the others are "Defenders".'
    ]
  },
  {
    id: 'play',
    icon: <BookOpen size={64} className="text-amber-500" />,
    title: 'Playing the Hand',
    content: 'The game consists of 13 "tricks" (rounds of 4 cards). The player leading chooses a suit, and everyone must follow that suit if possible.',
    bullets: [
      'Highest card of the led suit wins the trick.',
      'If you cannot follow suit, you can play a Trump card to win, or discard another suit.',
      'The Declarer plays both their hand and their partner\'s hand (the "Dummy", laid face up).'
    ]
  },
  {
    id: 'scoring',
    icon: <Trophy size={64} className="text-amber-500" />,
    title: 'Winning & Scoring',
    content: 'Points are awarded for making the contract, with huge bonuses for reaching high targets (Games and Slams).',
    bullets: [
      'Make your contract: Gain positive points toward your Masterpoints.',
      'Fail your contract: The Defenders score points instead.',
      'Master the strategy to maximize your score in both offense and defense!'
    ]
  }
];

export const LearnBasics: React.FC<LearnBasicsProps> = ({ onBack }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    sounds.playClick();
    if (currentSlide < slides.length - 1) setCurrentSlide(currentSlide + 1);
  };

  const prevSlide = () => {
    sounds.playClick();
    if (currentSlide > 0) setCurrentSlide(currentSlide - 1);
  };

  const slide = slides[currentSlide];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="h-screen w-full bg-slate-950 flex flex-col items-center justify-center p-6 sm:p-10 text-slate-100 overflow-hidden"
    >
      <button 
        onClick={() => { sounds.playClick(); onBack(); }}
        className="absolute top-8 left-8 flex items-center gap-2 text-slate-400 hover:text-amber-500 transition-colors uppercase tracking-widest font-bold text-sm"
      >
        <ArrowLeft size={20} /> Back to Lobby
      </button>

      <div className="w-full max-w-4xl flex flex-col flex-1 max-h-[800px] mt-12 bg-slate-900 border-2 border-slate-800 rounded-3xl p-6 md:p-10 lg:p-14 shadow-2xl relative overflow-hidden">
        {/* Progress bar */}
        <div className="absolute top-0 left-0 w-full h-2 bg-slate-800">
          <div 
            className="h-full bg-amber-500 transition-all duration-500 ease-out"
            style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
          />
        </div>

        <div className="flex-1 flex flex-col items-center justify-start sm:justify-center text-center relative z-10 overflow-y-auto py-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center max-w-2xl w-full"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-amber-500/10 rounded-3xl flex items-center justify-center mb-6 sm:mb-8 shrink-0">
                {slide.icon}
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-light italic text-white mb-4 sm:mb-6">{slide.title}</h2>
              <p className="text-lg sm:text-xl text-slate-400 leading-relaxed mb-8 sm:mb-10 italic">
                {slide.content}
              </p>
              
              <ul className="text-left w-full space-y-4">
                {slide.bullets.map((bullet, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + (i * 0.1) }}
                    className="flex items-start gap-4 text-base sm:text-lg text-slate-300"
                  >
                    <div className="w-2 h-2 mt-2 sm:mt-2.5 rounded-full bg-amber-500 shrink-0" />
                    <span>{bullet}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Contols */}
        <div className="flex flex-row items-center justify-between mt-6 sm:mt-8 pt-6 sm:pt-10 border-t border-slate-800/50 relative z-10 shrink-0 gap-4">
          <button 
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={`flex items-center justify-center gap-2 px-4 py-3 sm:px-6 rounded-xl font-bold uppercase tracking-wider transition-colors border-2 text-xs sm:text-sm ${
              currentSlide === 0 
                ? 'border-slate-800 text-slate-700 cursor-not-allowed' 
                : 'border-slate-700 hover:border-amber-500 text-slate-400 hover:text-amber-500'
            }`}
          >
            <ArrowLeft size={18} /> <span className="hidden sm:inline">Previous</span>
          </button>
          
          <div className="text-slate-500 font-bold tracking-widest text-xs sm:text-sm whitespace-nowrap">
            {currentSlide + 1} / {slides.length}
          </div>

          {currentSlide === slides.length - 1 ? (
             <button 
               onClick={() => { sounds.playClick(); onBack(); }}
               className="flex items-center justify-center gap-2 px-4 py-3 sm:px-8 rounded-xl font-bold uppercase tracking-wider transition-colors bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20 text-xs sm:text-sm"
             >
               <span className="hidden sm:inline">Start Playing</span><span className="sm:hidden">Play</span> <ArrowRight size={18} />
             </button>
          ) : (
            <button 
              onClick={nextSlide}
              className="flex items-center justify-center gap-2 px-4 py-3 sm:px-8 rounded-xl font-bold uppercase tracking-wider transition-colors bg-slate-800 hover:bg-slate-700 text-white border-2 border-slate-700 hover:border-slate-600 text-xs sm:text-sm"
            >
              Next <ArrowRight size={18} />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};
