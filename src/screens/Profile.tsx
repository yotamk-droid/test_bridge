import { motion } from 'motion/react';
import React from 'react';
import { ArrowLeft, Trophy, Star, Award, Target, Flame, Crown, Medal } from 'lucide-react';
import { sounds } from '../lib/soundEngine';

interface ProfileProps {
  onBack: () => void;
}

export const Profile: React.FC<ProfileProps> = ({ onBack }) => {
  const badges = [
    {
      id: 'b1',
      title: 'First Doubled Contract',
      description: 'You successfully made a contract that was doubled by the opponents.',
      icon: <Target size={32} className="text-white" />,
      color: 'bg-rose-500',
      shadow: 'shadow-rose-500/40',
      border: 'border-rose-400',
      earned: true,
      date: 'Mar 12, 2026',
    },
    {
      id: 'b2',
      title: 'Weekend Warrior',
      description: 'Played 5 tournaments over a single weekend.',
      icon: <Flame size={32} className="text-white" />,
      color: 'bg-orange-500',
      shadow: 'shadow-orange-500/40',
      border: 'border-orange-400',
      earned: true,
      date: 'Mar 15, 2026',
    },
    {
      id: 'b3',
      title: 'Grand Slammer',
      description: 'Bid and made a 7-level contract.',
      icon: <Crown size={32} className="text-white" />,
      color: 'bg-fuchsia-500',
      shadow: 'shadow-fuchsia-500/40',
      border: 'border-fuchsia-400',
      earned: false,
    },
    {
      id: 'b4',
      title: 'Social Butterfly',
      description: 'Made 10 friends on the platform.',
      icon: <Star size={32} className="text-white" />,
      color: 'bg-sky-500',
      shadow: 'shadow-sky-500/40',
      border: 'border-sky-400',
      earned: true,
      date: 'Apr 02, 2026',
    },
    {
      id: 'b5',
      title: 'Perfect Defense',
      description: 'Set the opponents by 3 or more tricks.',
      icon: <Medal size={32} className="text-white" />,
      color: 'bg-emerald-500',
      shadow: 'shadow-emerald-500/40',
      border: 'border-emerald-400',
      earned: true,
      date: 'Apr 10, 2026',
    },
    {
      id: 'b6',
      title: 'Tournament Champion',
      description: 'Place 1st overall in a Regional event.',
      icon: <Trophy size={32} className="text-white" />,
      color: 'bg-amber-500',
      shadow: 'shadow-amber-500/40',
      border: 'border-amber-400',
      earned: false,
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen w-full bg-slate-950 flex flex-col p-6 sm:p-10 text-slate-100 font-sans overflow-y-auto"
    >
      <div className="max-w-5xl mx-auto w-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <button 
            onClick={() => { sounds.playClick(); onBack(); }}
            className="flex items-center gap-2 text-slate-400 hover:text-amber-500 transition-colors uppercase tracking-widest font-bold text-sm"
          >
            <ArrowLeft size={20} /> Back to Dashboard
          </button>
        </div>

        {/* Profile Header & Masterpoints */}
        <div className="bg-slate-900 border-2 border-slate-800 rounded-[2rem] p-8 md:p-12 mb-12 relative overflow-hidden shadow-2xl flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
           <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
           
           <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-slate-800 border-4 border-amber-500 overflow-hidden shadow-[0_0_30px_rgba(245,158,11,0.3)] shrink-0">
             <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop" alt="Profile" className="w-full h-full object-cover" />
           </div>

           <div className="flex-1 text-center md:text-left flex flex-col justify-center items-center md:items-start h-full pt-2">
             <div className="flex items-center gap-3 mb-2">
               <h1 className="text-4xl md:text-5xl font-display font-bold text-white">Priya Patel</h1>
               <div className="bg-amber-500/20 border border-amber-500/50 text-amber-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-1 mt-1">
                 <Medal size={14} /> Sectional Master
               </div>
             </div>
             <p className="text-slate-400 text-lg mb-8 font-medium">"Bridge is a game of logic, partnership, and a little bit of magic."</p>
             
             <div className="w-full max-w-md bg-slate-950/50 border border-slate-800 rounded-2xl p-6 shadow-inner relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/4"></div>
               <p className="text-slate-500 font-bold uppercase tracking-widest text-sm mb-2">Official Masterpoints</p>
               <div className="flex items-baseline gap-2">
                 <span className="text-5xl md:text-6xl font-display font-medium text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-600 tracking-tight">
                   56.84
                 </span>
                 <span className="text-xl text-amber-500 font-bold">MP</span>
               </div>
               <div className="mt-4 flex gap-4 text-sm font-semibold">
                  <div className="flex flex-col"><span className="text-slate-500 uppercase tracking-widest text-[10px]">Black</span><span className="text-slate-300">22.14</span></div>
                  <div className="flex flex-col"><span className="text-slate-500 uppercase tracking-widest text-[10px]">Silver</span><span className="text-slate-300">18.50</span></div>
                  <div className="flex flex-col"><span className="text-slate-500 uppercase tracking-widest text-[10px]">Red</span><span className="text-red-400">12.20</span></div>
                  <div className="flex flex-col"><span className="text-slate-500 uppercase tracking-widest text-[10px]">Gold</span><span className="text-amber-400">4.00</span></div>
               </div>
             </div>
           </div>
        </div>

        {/* Social Division Achievements */}
        <div className="mb-6 flex items-center gap-4">
          <h2 className="text-3xl font-display font-semibold text-white flex items-center gap-3 tracking-tight">
             <Award className="text-amber-500" size={32} />
             Social Division Achievements
          </h2>
        </div>
        <p className="text-slate-400 text-lg mb-10">Collect unique badges as you reach exciting milestones on your journey.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {badges.map((badge, i) => (
             <motion.div
               key={badge.id}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
               className={`relative bg-slate-900 border-2 rounded-[2rem] p-6 flex flex-col items-center text-center transition-all ${
                 badge.earned 
                   ? `border-slate-700 hover:border-slate-500 focus:outline-none focus:ring-4 focus:ring-slate-500/30 shadow-xl ${badge.shadow}` 
                   : 'border-slate-800/50 opacity-60 grayscale-[50%]'
               }`}
             >
               <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 border-4 shadow-xl ${
                 badge.earned ? `${badge.color} ${badge.border} ${badge.shadow}` : 'bg-slate-800 border-slate-700 text-slate-600'
               }`}>
                 {badge.earned ? badge.icon : <Award size={32} />}
               </div>
               
               <h3 className={`text-xl font-bold mb-3 ${badge.earned ? 'text-white' : 'text-slate-400'}`}>
                 {badge.title}
               </h3>
               
               <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">
                 {badge.description}
               </p>
               
               {badge.earned ? (
                 <div className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-400/10 px-4 py-1.5 rounded-full border border-emerald-400/20 mt-auto">
                   Unlocked {badge.date}
                 </div>
               ) : (
                 <div className="text-xs font-bold uppercase tracking-widest text-slate-500 bg-slate-800 px-4 py-1.5 rounded-full border border-slate-700 mt-auto">
                   Locked
                 </div>
               )}
             </motion.div>
          ))}
        </div>

      </div>
    </motion.div>
  );
};
