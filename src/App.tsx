import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { Dashboard } from './screens/Dashboard';
import { Tutorial } from './screens/Tutorial';
import { SocialTable } from './screens/SocialTable';
import { LearnBasics } from './screens/LearnBasics';
import { TournamentSchedule } from './screens/TournamentSchedule';
import { BiddingPractice } from './screens/BiddingPractice';

import { Store } from './screens/Store';
import { Profile } from './screens/Profile';

export type Screen = 'dashboard' | 'tutorial' | 'social' | 'basics' | 'schedule' | 'bidding' | 'store' | 'profile';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden select-none">
      <AnimatePresence mode="wait">
        {currentScreen === 'dashboard' && (
          <Dashboard key="dashboard" onNavigate={setCurrentScreen} />
        )}
        {currentScreen === 'tutorial' && (
          <Tutorial key="tutorial" onBack={() => setCurrentScreen('dashboard')} />
        )}
        {currentScreen === 'social' && (
          <SocialTable key="social" onBack={() => setCurrentScreen('dashboard')} />
        )}
        {currentScreen === 'basics' && (
          <LearnBasics key="basics" onBack={() => setCurrentScreen('dashboard')} />
        )}
        {currentScreen === 'schedule' && (
          <TournamentSchedule key="schedule" onBack={() => setCurrentScreen('dashboard')} />
        )}
        {currentScreen === 'bidding' && (
          <BiddingPractice key="bidding" onBack={() => setCurrentScreen('dashboard')} />
        )}
        {currentScreen === 'store' && (
          <Store key="store" onBack={() => setCurrentScreen('dashboard')} />
        )}
        {currentScreen === 'profile' && (
          <Profile key="profile" onBack={() => setCurrentScreen('dashboard')} />
        )}
      </AnimatePresence>
    </div>
  );
}

