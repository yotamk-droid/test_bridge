import { motion } from 'motion/react';
import { Award, BookOpen, ChevronRight, Play, Trophy, Users, Calendar, Crown, FileText, ShoppingCart, ShieldAlert, User } from 'lucide-react';
import React, { useEffect } from 'react';
import { sounds } from '../lib/soundEngine';

interface DashboardProps {
  onNavigate: (screen: 'dashboard' | 'tutorial' | 'social' | 'basics' | 'schedule' | 'bidding' | 'store' | 'profile') => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  
  const handleNavigate = (screen: 'dashboard' | 'tutorial' | 'social' | 'basics' | 'schedule' | 'bidding' | 'store' | 'profile') => {
    sounds.playClick();
    onNavigate(screen);
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 w-full min-h-screen flex flex-col gap-6"
    >
      {/* Top Bar Navigation */}
      <div className="flex justify-between items-center bg-slate-900 border-2 border-slate-800 p-4 rounded-2xl mb-2">
        <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
           <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-amber-500"><path d="M12 2L8 10H16L12 2Z" /><path d="M12 22L16 14H8L12 22Z" /></svg>
           BridgeBros
        </h2>
        <button 
          onClick={() => handleNavigate('store')}
          className="flex items-center gap-2 px-6 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-full font-bold uppercase tracking-wider text-xs transition-colors shadow-lg shadow-amber-500/20"
        >
          <ShoppingCart size={16} /> Store
        </button>
      </div>

      {/* Header / Profile Section */}
      <header className="flex flex-col lg:flex-row gap-6 mb-4">
        {/* Profile Card */}
        <div className="flex-1 bg-slate-900 border-2 border-slate-800 rounded-3xl p-6 md:p-10 flex flex-col sm:flex-row items-center sm:items-start gap-8 relative overflow-hidden">
          
          <div className="relative">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-amber-500 overflow-hidden bg-slate-800">
               <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop" alt="Profile avatar" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-amber-500 text-slate-900 rounded-full p-1.5 shadow-lg">
              <Crown size={20} />
            </div>
          </div>
          
          <div className="flex-1 text-center sm:text-left flex flex-col justify-center h-full">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
              <h1 className="text-3xl sm:text-4xl font-display font-semibold text-white tracking-tight">Priya <span className="font-bold text-amber-500">Patel</span></h1>
              <span className="bg-amber-500 rounded-full p-1 w-6 h-6 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-slate-950"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
              </span>
            </div>
            <p className="text-slate-400 text-lg mb-3">Bridge Club Member Profile</p>
            <div className="flex items-center justify-center sm:justify-start gap-2 text-amber-500 font-semibold mb-4 text-lg">
              <Crown size={20} />
              <span>Premier Member</span>
            </div>
          </div>
          
          <div className="text-center sm:text-right flex flex-col justify-center items-center sm:items-end">
            <p className="text-slate-500 text-sm uppercase tracking-widest font-semibold mb-1">ACBL Masterpoints</p>
            <div className="text-4xl sm:text-5xl font-display font-bold text-amber-500 mb-2 flex items-baseline justify-center sm:justify-end gap-1 tracking-tight">
              2,847<span className="text-2xl text-amber-500/70">.36</span><span className="text-sm border border-slate-800 rounded px-1 text-slate-400 pb-1 ml-1 font-sans">MP</span>
            </div>
            <p className="text-slate-400 text-lg mb-4 font-medium">Top 7% of all players</p>
            <button 
              onClick={() => handleNavigate('profile')}
              className="flex items-center gap-2 px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-full font-bold uppercase tracking-wider text-xs transition-colors border border-slate-700"
            >
              <Award size={16} className="text-amber-500" /> View Achievements
            </button>
          </div>
        </div>

        {/* Mini Ranking Ladder Component */}
        <div className="w-full lg:w-80 bg-slate-900 border-2 border-slate-800 rounded-3xl p-8 text-center flex flex-col justify-center">
          <p className="text-slate-500 text-sm mb-6 font-bold uppercase tracking-widest">Seasonal Ranking</p>
           <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 mb-6">
             <div className="flex items-center justify-center gap-3 text-amber-500 mb-2">
               <Trophy size={28} />
               <span className="text-2xl font-display font-bold">Gold Life Master</span>
             </div>
             <p className="text-sm text-slate-400 font-medium">3,200 MP to next rank</p>
           </div>
           {/* Progress bar */}
           <div className="w-full bg-slate-800 rounded-full h-2 mb-2 overflow-hidden">
             <div className="bg-amber-500 h-2 rounded-full" style={{ width: '75%' }}></div>
           </div>
           <div className="flex justify-between text-xs font-bold text-slate-500">
              <span>2,500</span>
              <span>3,500</span>
           </div>
        </div>
      </header>

      {/* Main Navigation Actions */}
      <h2 className="text-3xl font-display font-semibold text-white mb-6 mt-8 flex items-center gap-3 tracking-tight">
        <div className="w-8 h-8 flex-shrink-0 bg-amber-500 flex items-center justify-center rounded-full text-slate-950">
          <Play size={16} className="fill-current ml-0.5" />
        </div>
        Let's Play
      </h2>
      <div className="flex flex-col xl:flex-row gap-6 mb-8">
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Learn Card */}
          <motion.div
             whileHover={{ scale: 1.02, y: -4 }}
             className="relative text-left bg-slate-900 border-2 border-slate-800 hover:border-amber-500 transition-all p-6 lg:p-8 rounded-3xl flex flex-col justify-between overflow-hidden min-h-[300px] focus:outline-none focus:ring-4 focus:ring-amber-500/50"
          >
            <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors">
               <BookOpen size={32} className="text-amber-500 group-hover:text-slate-950 transition-colors" />
            </div>
            <div className="relative z-10 flex-1 flex flex-col">
              <h3 className="text-3xl font-display font-bold text-white mb-3">
                Learn
              </h3>
              <p className="text-slate-400 text-lg max-w-[90%] leading-relaxed mb-8">
                Master bridge with interactive lessons and our advanced AI Coach.
              </p>
              <div className="mt-auto flex flex-col gap-3">
                <button 
                  onClick={() => handleNavigate('basics')}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-4 rounded-xl transition-colors uppercase tracking-wider text-sm flex items-center justify-center gap-2 border border-slate-700"
                >
                  <FileText size={16} /> Basics Guide
                </button>
                <div className="flex flex-col xl:flex-row gap-3">
                  <button 
                    onClick={() => handleNavigate('tutorial')}
                    className="flex-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3 px-4 rounded-xl transition-colors uppercase tracking-wider text-sm flex items-center justify-center gap-2"
                  >
                    Trick Play
                  </button>
                  <button 
                    onClick={() => handleNavigate('bidding')}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-4 rounded-xl transition-colors uppercase tracking-wider text-sm flex items-center justify-center gap-2"
                  >
                    Bidding
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Social Card */}
          <motion.button
            whileHover={{ scale: 1.02, y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleNavigate('social')}
            className="group relative text-left bg-slate-900 border-2 border-slate-800 hover:border-amber-500 transition-all p-6 lg:p-8 rounded-3xl flex flex-col justify-between overflow-hidden min-h-[300px] focus:outline-none focus:ring-4 focus:ring-amber-500/50"
          >
            <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors">
               <Users size={32} className="text-amber-500 group-hover:text-slate-950 transition-colors" />
            </div>
            <div className="relative z-10 flex-1 flex flex-col">
              <h3 className="text-3xl font-display font-bold text-white mb-3">
                Play Social
              </h3>
              <p className="text-slate-400 text-lg max-w-[90%] leading-relaxed mb-8">
                Join a table with friends. High-quality video chat built right in.
              </p>
              <div className="mt-auto text-amber-500 text-lg font-bold flex items-center gap-2 group-hover:gap-4 transition-all uppercase tracking-wider">
                Join a Table <ChevronRight size={24} />
              </div>
            </div>
          </motion.button>

          {/* Competitive Card */}
          <motion.button
            whileHover={{ scale: 1.02, y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleNavigate('schedule')}
            className="group relative text-left bg-slate-900 border-2 border-slate-800 hover:border-amber-500 transition-all p-6 lg:p-8 rounded-3xl flex flex-col justify-between overflow-hidden min-h-[300px] focus:outline-none focus:ring-4 focus:ring-amber-500/50"
          >
            <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors">
               <Trophy size={32} className="text-amber-500 group-hover:text-slate-950 transition-colors" />
            </div>
            <div className="relative z-10 flex-1 flex flex-col">
              <h3 className="text-3xl font-display font-bold text-white mb-3">
                Competitive
              </h3>
              <p className="text-slate-400 text-lg max-w-[90%] leading-relaxed mb-8">
                Weekly ACBL sanctioned tournaments and ranked matches.
              </p>
              <div className="mt-auto text-amber-500 text-lg font-bold flex items-center gap-2 group-hover:gap-4 transition-all uppercase tracking-wider">
                View Schedule <ChevronRight size={24} />
              </div>
            </div>
          </motion.button>
        </div>
        
        {/* Live Activity Feed */}
        <div className="w-full xl:w-80 flex-shrink-0 bg-slate-900 border-2 border-slate-800 rounded-3xl p-6 flex flex-col relative overflow-hidden h-[500px]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display font-bold text-white text-lg">Live Activity</h3>
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>
          
          <div className="flex-1 overflow-hidden relative">
            <div className="absolute inset-0 overflow-y-auto pr-2 scrollbar-hide space-y-4">
              {/* Fake Activity Items */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0">
                    <Award size={14} className="text-indigo-400" />
                  </div>
                  <p className="text-sm text-slate-300 font-medium">
                    <span className="text-white font-bold">Jane M.</span> just earned her Sectional Master badge! 🏆
                  </p>
                </div>
                <span className="text-xs text-slate-500 pl-11">2 mins ago</span>
              </div>
              
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
                    <Users size={14} className="text-amber-400" />
                  </div>
                  <p className="text-sm text-slate-300 font-medium">
                    <span className="text-white font-bold">Mark & Sarah</span> won the Sunday Club Game! 🃏
                  </p>
                </div>
                <span className="text-xs text-slate-500 pl-11">15 mins ago</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                    <Play size={14} className="text-emerald-400" />
                  </div>
                  <p className="text-sm text-slate-300 font-medium">
                    <span className="text-white font-bold">Table #4</span> just bid a Grand Slam and made it! 🔥
                  </p>
                </div>
                <span className="text-xs text-slate-500 pl-11">28 mins ago</span>
              </div>
              
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex flex-col gap-2 opacity-60">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0">
                    <Award size={14} className="text-indigo-400" />
                  </div>
                  <p className="text-sm text-slate-300 font-medium">
                    <span className="text-white font-bold">David S.</span> reached 5,000 MP! 👑
                  </p>
                </div>
                <span className="text-xs text-slate-500 pl-11">1 hr ago</span>
              </div>
            </div>
            {/* Fade Out Gradient at bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-900 to-transparent pointer-events-none"></div>
          </div>
        </div>
      </div>

    </motion.div>
  );
};
