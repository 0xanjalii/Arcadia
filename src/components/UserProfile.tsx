import React, { useState } from 'react';
import { audioSynth } from '../services/audio';

interface BadgeItem {
  name: string;
  date: string;
  icon: string;
  colorClass: string;
  shadowClass: string;
  description: string;
}

export const UserProfile: React.FC = () => {
  const [friendStatus, setFriendStatus] = useState<'ADD_FRIEND' | 'FRIEND_ADDED'>('ADD_FRIEND');
  const [selectedBadge, setSelectedBadge] = useState<BadgeItem | null>(null);

  const badges: BadgeItem[] = [
    {
      name: 'Arcade King',
      date: '10.24.84',
      icon: 'workspace_premium',
      colorClass: 'text-secondary-container',
      shadowClass: 'shadow-[4px_4px_0px_0px_rgba(255,36,228,1)]',
      description: 'Awarded for holding the cabinet high score for 24 continuous hours.'
    },
    {
      name: '100 Wins',
      date: '09.15.84',
      icon: 'military_tech',
      colorClass: 'text-tertiary',
      shadowClass: 'shadow-[4px_4px_0px_0px_rgba(189,237,0,1)]',
      description: 'Defeated 100 operators in official match arena tournaments.'
    },
    {
      name: 'Defender',
      date: '08.02.84',
      icon: 'shield',
      colorClass: 'text-on-background',
      shadowClass: 'shadow-[4px_4px_0px_0px_#e5e2e1]',
      description: 'Maintained a flawless defense in a ranked match with zero captures.'
    },
    {
      name: 'First Blood',
      date: '01.01.84',
      icon: 'star',
      colorClass: 'text-error',
      shadowClass: 'shadow-[4px_4px_0px_0px_#ffb4ab]',
      description: 'Captured the first piece in a ranked match under 30 seconds.'
    }
  ];

  const handleFriendClick = () => {
    if (friendStatus === 'ADD_FRIEND') {
      audioSynth.playLevelUp();
      setFriendStatus('FRIEND_ADDED');
    } else {
      audioSynth.playClick();
      setFriendStatus('ADD_FRIEND');
    }
  };

  const handleBadgeClick = (badge: BadgeItem) => {
    audioSynth.playClick();
    setSelectedBadge(badge);
  };

  return (
    <main className="flex-grow w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-16 flex flex-col gap-8 md:gap-16 z-10 relative bg-grid-pattern">
      {/* Top Section: User Summary Card */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        <div className="md:col-span-12 border-8 border-on-background bg-surface-container shadow-[8px_8px_0px_0px_#ff24e4] p-gutter md:p-8 flex flex-col md:flex-row gap-8 items-center md:items-start relative overflow-hidden group hover:border-secondary transition-colors">
          
          {/* Avatar frame */}
          <div className="w-32 h-32 md:w-48 md:h-48 border-8 border-primary-fixed-dim bg-background shrink-0 shadow-[4px_4px_0px_0px_#00dce6] p-2 flex items-center justify-center font-bold text-7xl select-none">
            🦎
          </div>

          {/* User Bio and Stats progress */}
          <div className="flex flex-col flex-grow w-full">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
              <div>
                <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-background uppercase tracking-tight">
                  @NeonViper
                </h1>
                <div className="font-label-bold text-label-bold text-tertiary-fixed-dim inline-block border-2 border-tertiary-fixed-dim px-2 py-1 mt-2">
                  RANK: ELITE VOYAGER
                </div>
              </div>
              <button 
                onClick={handleFriendClick}
                className={`btn-brutal border-4 border-on-background font-label-bold text-label-bold px-6 py-3 uppercase shadow-[4px_4px_0px_0px_#00dce6] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all ${
                  friendStatus === 'FRIEND_ADDED' 
                    ? 'bg-primary-fixed-dim text-background shadow-[4px_4px_0px_0px_#ff24e4]' 
                    : 'bg-background text-primary-fixed-dim'
                }`}
              >
                {friendStatus === 'ADD_FRIEND' ? 'Add Friend' : 'Friend Added ✔'}
              </button>
            </div>

            {/* XP progress bar */}
            <div className="mt-auto w-full">
              <div className="flex justify-between font-label-bold text-label-bold mb-2">
                <span className="text-primary-fixed-dim animate-pulse">LEVEL 42</span>
                <span className="text-on-background">8,450 / 10,000 XP</span>
              </div>
              <div className="h-8 border-4 border-on-background bg-background w-full relative">
                <div className="h-full bg-primary-fixed-dim progress-bar-stripes transition-all duration-500" style={{ width: '84.5%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Middle Grid layout */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter">
        
        {/* Left column: Badges and Hardware details */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          
          {/* Badge list card */}
          <div className="border-8 border-on-background bg-surface-container shadow-[8px_8px_0px_0px_#00dce6] group hover:border-secondary transition-colors">
            <div className="bg-primary-fixed-dim border-b-8 border-on-background px-4 py-3">
              <h2 className="font-label-bold text-label-bold text-background uppercase tracking-widest">
                BADGE COLLECTION
              </h2>
            </div>
            
            <div className="p-gutter md:p-8 grid grid-cols-2 sm:grid-cols-4 gap-gutter">
              {badges.map(b => (
                <div 
                  key={b.name} 
                  onClick={() => handleBadgeClick(b)}
                  className="flex flex-col items-center gap-2 cursor-pointer group/badge"
                >
                  <div className={`w-20 h-20 border-4 border-on-background bg-background flex items-center justify-center transition-transform group-hover/badge:-translate-y-1 ${b.shadowClass}`}>
                    <span className={`material-symbols-outlined text-4xl ${b.colorClass}`} style={{ fontVariationSettings: "'FILL' 1" }}>
                      {b.icon}
                    </span>
                  </div>
                  <span className="font-label-sm text-label-sm text-on-background text-center uppercase mt-1">{b.name}</span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant text-[10px]">{b.date}</span>
                </div>
              ))}
            </div>

            {/* Selected Badge Inspector panel */}
            {selectedBadge && (
              <div className="border-t-4 border-on-background p-4 bg-background animate-fadeIn">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-label-bold text-label-bold text-primary-fixed-dim uppercase">
                    Badge Details: {selectedBadge.name}
                  </h4>
                  <button 
                    onClick={() => { audioSynth.playClick(); setSelectedBadge(null); }}
                    className="text-on-surface-variant hover:text-white font-bold"
                  >
                    CLOSE
                  </button>
                </div>
                <p className="font-body-md text-label-sm text-on-surface-variant uppercase leading-relaxed">
                  {selectedBadge.description}
                </p>
              </div>
            )}
          </div>

          {/* Stats details card */}
          <div className="border-8 border-on-background bg-surface-container shadow-[8px_8px_0px_0px_#ff24e4] group hover:border-secondary transition-colors">
            <div className="bg-secondary-fixed-dim border-b-8 border-on-background px-4 py-3">
              <h2 className="font-label-bold text-label-bold text-background uppercase tracking-widest">
                HARDWARE STATS
              </h2>
            </div>
            <div className="p-gutter md:p-8 flex flex-col gap-6 bg-surface">
              <div className="flex justify-between items-end border-b-4 border-outline-variant pb-2">
                <span className="font-label-bold text-label-bold text-on-surface-variant uppercase">TOTAL MATCH WINS</span>
                <span className="font-headline-lg-mobile text-headline-lg-mobile text-tertiary leading-none">1,337</span>
              </div>
              <div className="flex justify-between items-end border-b-4 border-outline-variant pb-2">
                <span className="font-label-bold text-label-bold text-on-surface-variant uppercase">SYSTEM HOURS ACTIVE</span>
                <span className="font-headline-lg-mobile text-headline-lg-mobile text-primary-fixed-dim leading-none">9,001</span>
              </div>
              <div className="flex justify-between items-end border-b-4 border-outline-variant pb-2">
                <span className="font-label-bold text-label-bold text-on-surface-variant uppercase">GLOBAL USER INDEX</span>
                <span className="font-headline-lg-mobile text-headline-lg-mobile text-secondary-fixed-dim leading-none">#42</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Recent Activity timelines */}
        <div className="lg:col-span-5 w-full">
          <div className="border-8 border-on-background bg-surface-container shadow-[8px_8px_0px_0px_#bded00] h-full flex flex-col group hover:border-secondary transition-colors">
            <div className="bg-tertiary-fixed-dim border-b-8 border-on-background px-4 py-3">
              <h2 className="font-label-bold text-label-bold text-background uppercase tracking-widest">
                SYSTEM LOG
              </h2>
            </div>
            
            <div className="p-gutter md:p-6 flex flex-col gap-6 overflow-y-auto max-h-[500px]">
              {/* Log items */}
              <div className="flex gap-4 relative">
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 bg-tertiary border-2 border-on-background z-10"></div>
                  <div className="w-1 bg-outline-variant h-full absolute top-4"></div>
                </div>
                <div className="pb-6">
                  <span className="font-label-sm text-label-sm text-on-surface-variant block mb-1">Today, 14:02</span>
                  <p className="font-body-md text-body-md text-on-background">
                    Won a match in <span className="text-tertiary font-bold underline">Chess Arena</span> vs CPU.
                  </p>
                  <div className="mt-2 text-label-sm font-label-bold border-2 border-tertiary text-tertiary px-2 py-1 inline-block">
                    +50 XP
                  </div>
                </div>
              </div>

              <div className="flex gap-4 relative">
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 bg-secondary-container border-2 border-on-background z-10"></div>
                  <div className="w-1 bg-outline-variant h-full absolute top-4"></div>
                </div>
                <div className="pb-6">
                  <span className="font-label-sm text-label-sm text-on-surface-variant block mb-1">Yesterday, 22:45</span>
                  <p className="font-body-md text-body-md text-on-background">
                    Unlocked Badge: <span className="text-secondary font-bold">Legendary Arcade King</span>.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 relative">
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 bg-primary-fixed-dim border-2 border-on-background z-10"></div>
                  <div className="w-1 bg-outline-variant h-full absolute top-4"></div>
                </div>
                <div className="pb-6">
                  <span className="font-label-sm text-label-sm text-on-surface-variant block mb-1">Oct 24, 1984</span>
                  <p className="font-body-md text-body-md text-on-background">
                    Level Up! Reached <span className="text-primary-fixed-dim font-bold">Level 42</span>.
                  </p>
                  <div className="mt-2 text-label-sm font-label-bold border-2 border-primary-fixed-dim text-primary-fixed-dim px-2 py-1 inline-block">
                    +1000 XP
                  </div>
                </div>
              </div>

              <div className="flex gap-4 relative">
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 bg-outline border-2 border-on-background z-10"></div>
                </div>
                <div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant block mb-1">Oct 23, 1984</span>
                  <p className="font-body-md text-body-md text-on-background">Lost connection to server lobby.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </section>
    </main>
  );
};
