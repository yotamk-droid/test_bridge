import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';
import { ArrowLeft, Calendar, MapPin, Trophy, ChevronRight, Filter, Medal, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../lib/soundEngine';

interface TournamentScheduleProps {
  onBack: () => void;
}

type EventTier = 'NABC' | 'Regional' | 'Sectional' | 'Club';

interface BridgeEvent {
  id: string;
  title: string;
  dates: string;
  month: string;
  location: string;
  tier: EventTier;
  points: string;
  pointsColor: string;
}

const mockEvents: BridgeEvent[] = [
  {
    id: 'e1',
    title: 'Spring North American Bridge Championships',
    dates: '13-23',
    month: 'MAR',
    location: 'Memphis, TN / Online Qualifying',
    tier: 'NABC',
    points: 'Platinum & Gold Points',
    pointsColor: 'text-amber-300',
  },
  {
    id: 'e2',
    title: 'BridgeBros Monthly Regional',
    dates: '02-05',
    month: 'APR',
    location: 'BridgeBros Pro (Online)',
    tier: 'Regional',
    points: 'Gold & Red Points',
    pointsColor: 'text-red-400',
  },
  {
    id: 'e3',
    title: 'Spring Silver Sectional',
    dates: '15-16',
    month: 'APR',
    location: 'Virtual Table 12',
    tier: 'Sectional',
    points: 'Silver Points',
    pointsColor: 'text-slate-300',
  },
  {
    id: 'e4',
    title: 'Daily Super Club Game',
    dates: 'Today',
    month: 'NOW',
    location: 'BridgeBros Pro (Online)',
    tier: 'Club',
    points: 'Black Points (Upgraded)',
    pointsColor: 'text-slate-500',
  },
  {
    id: 'e5',
    title: 'Summer NABC Preview',
    dates: '10-15',
    month: 'MAY',
    location: 'Toronto, ON / Mixed Pairs',
    tier: 'NABC',
    points: 'Gold Points',
    pointsColor: 'text-amber-400',
  }
];

const filters = ['All', 'NABC', 'Regional', 'Sectional'];

export const TournamentSchedule: React.FC<TournamentScheduleProps> = ({ onBack }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [showWinModal, setShowWinModal] = useState(false);

  const filteredEvents = mockEvents.filter(event => 
    activeFilter === 'All' || event.tier === activeFilter
  );

  const handleSimulateWin = () => {
    sounds.playClick();
    setShowWinModal(true);
    
    // Fire confetti
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#f59e0b', '#fbbf24', '#fffbeb']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#f59e0b', '#fbbf24', '#fffbeb']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen w-full bg-slate-950 flex flex-col p-6 sm:p-10 text-slate-100 font-sans"
    >
      <div className="max-w-5xl mx-auto w-full relative">
        
        {/* Floating Developer Action */}
        <button 
          onClick={handleSimulateWin}
          className="absolute top-0 right-0 sm:right-64 md:-right-4 mt-2 px-3 py-1 bg-amber-500/20 text-amber-500 text-xs font-bold uppercase rounded-full border border-amber-500/50 hover:bg-amber-500/30 transition-colors z-20"
        >
          [Demo] End Tournament
        </button>
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12 relative z-10 pt-4">
          <div className="flex items-start gap-4 flex-col">
            <button 
              onClick={() => { sounds.playClick(); onBack(); }}
              className="flex items-center gap-2 text-slate-400 hover:text-amber-500 transition-colors uppercase tracking-widest font-bold text-sm mb-2"
            >
              <ArrowLeft size={20} /> Back to Dashboard
            </button>
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-white flex items-center gap-4 tracking-tight">
              <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center shrink-0">
                 <Calendar size={28} className="text-amber-500" />
              </div>
              Tournament Schedule
            </h1>
          </div>
          
          {/* Masterpoints Balance Snippet */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-4 hidden sm:flex shrink-0">
            <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-amber-500 overflow-hidden">
               <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop" alt="Profile" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-slate-500 font-bold">Your Balance</div>
              <div className="text-xl font-display font-bold text-amber-500">2,847.36 <span className="text-sm font-sans font-medium text-slate-400">MP</span></div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
          <div className="flex items-center gap-2 text-slate-500 mr-2 shrink-0">
            <Filter size={18} />
          </div>
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => { sounds.playClick(); setActiveFilter(filter); }}
              className={`px-6 py-2.5 rounded-full font-bold uppercase tracking-wider text-sm transition-all whitespace-nowrap border-2 ${
                activeFilter === filter 
                  ? 'bg-amber-500 border-amber-500 text-slate-950' 
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-amber-500/50 hover:text-slate-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Event List */}
        <div className="flex flex-col gap-4">
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((event, index) => (
              <motion.div
                key={event.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                className="group bg-slate-900 border-2 border-slate-800 hover:border-amber-500 rounded-3xl p-2 sm:p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 transition-all shadow-xl"
              >
                {/* Date Block */}
                <div className="bg-slate-950 rounded-2xl p-4 flex flex-col items-center justify-center shrink-0 sm:w-32 border border-slate-800 group-hover:border-amber-500/30 transition-colors">
                  <span className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-1">{event.month}</span>
                  <span className="text-2xl sm:text-3xl font-display font-medium text-white">{event.dates}</span>
                </div>

                {/* Event Details */}
                <div className="flex-1 flex flex-col justify-center px-2 sm:px-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {event.tier}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-2">{event.title}</h3>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-slate-400 font-medium">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={16} /> {event.location}
                    </span>
                    <span className={`flex items-center gap-1.5 ${event.pointsColor}`}>
                      <Trophy size={16} /> {event.points}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="p-2 sm:pr-4 flex items-center justify-end sm:justify-center shrink-0">
                  <button onClick={() => sounds.playClick()} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-white font-bold py-3 px-6 rounded-xl transition-colors uppercase tracking-wider text-sm border border-slate-700 hover:border-amber-500 group-hover:bg-slate-800">
                    Register <ChevronRight size={18} className="hidden sm:block" />
                  </button>
                </div>
              </motion.div>
            ))}
            
            {filteredEvents.length === 0 && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-20 text-center text-slate-500 font-medium text-lg"
              >
                No events found for this category.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Gamification Modal overlay */}
      <AnimatePresence>
        {showWinModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
               initial={{ scale: 0.8, y: 50 }}
               animate={{ scale: 1, y: 0 }}
               exit={{ scale: 0.8, y: 50, opacity: 0 }}
               className="bg-slate-900 border border-slate-800 p-8 md:p-12 rounded-[2rem] max-w-lg w-full text-center shadow-2xl relative overflow-hidden"
            >
               <button 
                 onClick={() => { sounds.playClick(); setShowWinModal(false); }}
                 className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors"
               >
                 <X size={24} />
               </button>

               <div className="w-32 h-32 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_50px_rgba(245,158,11,0.3)]">
                 <Trophy size={64} className="text-amber-500" />
               </div>
               
               <h2 className="text-4xl font-display font-bold text-white mb-2 tracking-tight">Tournament Complete!</h2>
               <p className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-8">Top 10% Finish</p>
               
               <div className="grid grid-cols-2 gap-4 mb-8">
                 <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl flex flex-col items-center justify-center">
                   <span className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Rank</span>
                   <span className="text-2xl font-bold text-white">4th / 128</span>
                 </div>
                 <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl flex flex-col items-center justify-center">
                   <span className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Masterpoints</span>
                   <span className="text-2xl font-bold text-amber-500 flex items-center gap-1">+12.4 <span className="text-sm border border-slate-800 rounded px-1 font-sans mt-0.5">MP</span></span>
                 </div>
               </div>

               <button 
                 onClick={() => { sounds.playClick(); setShowWinModal(false); }}
                 className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-4 rounded-xl transition-all shadow-lg shadow-amber-500/20 uppercase tracking-wider text-sm"
               >
                 Claim Rewards
               </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
