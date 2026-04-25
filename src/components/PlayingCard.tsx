import { clsx } from 'clsx';
import { motion } from 'motion/react';
import React from 'react';

export type Suit = 'spades' | 'hearts' | 'diamonds' | 'clubs';
export type Rank = 'A' | 'K' | 'Q' | 'J' | '10' | '9' | '8' | '7' | '6' | '5' | '4' | '3' | '2';

interface PlayingCardProps {
  suit: Suit;
  rank: Rank;
  onClick?: () => void;
  isHighlighted?: boolean;
  className?: string;
  isInteractive?: boolean;
}

const suitSymbols: Record<Suit, string> = {
  spades: '♠',
  hearts: '♥',
  diamonds: '♦',
  clubs: '♣',
};

const suitColors: Record<Suit, string> = {
  spades: 'text-slate-900',
  hearts: 'text-red-600',
  diamonds: 'text-red-600',
  clubs: 'text-slate-900',
};

export const PlayingCard: React.FC<PlayingCardProps> = ({
  suit,
  rank,
  onClick,
  isHighlighted,
  className,
  isInteractive = true,
}) => {
  return (
    <motion.button
      onClick={onClick}
      whileHover={isInteractive ? { y: -16, scale: 1.05 } : {}}
      whileTap={isInteractive ? { scale: 0.95 } : {}}
      className={clsx(
        'relative bg-white rounded-lg shadow-xl border flex flex-col justify-between overflow-hidden',
        'w-16 h-24 sm:w-20 sm:h-28 md:w-24 md:h-32 focus:outline-none focus:ring-4 focus:ring-blue-400',
        suitColors[suit],
        isHighlighted ? 'ring-4 ring-green-400 shadow-[0_0_20px_rgba(74,222,128,0.5)]' : 'border-slate-200',
        !isInteractive && 'cursor-default pointer-events-none',
        className
      )}
      style={{ userSelect: 'none' }}
    >
      {/* Top Left Rank/Suit */}
      <div className="absolute top-1 left-2 flex flex-col items-center">
        <span className="text-sm sm:text-base md:text-xl font-bold leading-none">{rank}</span>
        <span className="text-sm sm:text-base md:text-lg leading-none">{suitSymbols[suit]}</span>
      </div>

      {/* Center Large Suit */}
      <div className="flex-grow flex items-center justify-center opacity-80 mt-2">
        <span className="text-3xl sm:text-4xl md:text-5xl">{suitSymbols[suit]}</span>
      </div>
      
      {/* Bottom Right Rank/Suit (Inverted) */}
      <div className="absolute bottom-1 right-2 flex flex-col items-center rotate-180">
        <span className="text-sm sm:text-base md:text-xl font-bold leading-none">{rank}</span>
        <span className="text-sm sm:text-base md:text-lg leading-none">{suitSymbols[suit]}</span>
      </div>
    </motion.button>
  );
};
