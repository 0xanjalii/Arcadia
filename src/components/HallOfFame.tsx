import React, { useState, useEffect } from 'react';
import { audioSynth } from '../services/audio';

interface LeaderboardEntry {
  rank: number;
  username: string;
  guild: string;
  xp: number;
  badge: string;
  avatar: string;
}

interface ActivityItem {
  id: string;
  time: string;
  icon: string;
  iconColor: string;
  text: string;
}

export const HallOfFame: React.FC = () => {
  const [tab, setTab] = useState<'daily' | 'weekly' | 'alltime'>('alltime');
  const [activities, setActivities] = useState<ActivityItem[]>([
    { id: '1', time: '2 mins ago', icon: 'military_tech', iconColor: 'text-tertiary', text: '@NeonViper unlocked the Legendary badge in Cyber Chess.' },
    { id: '2', time: '15 mins ago', icon: 'trending_up', iconColor: 'text-secondary', text: '@GlitchZero set a new server record for Daily XP gain.' },
    { id: '3', time: '1 hour ago', icon: 'swords', iconColor: 'text-primary-container', text: 'Tournament NEON CLASH VI has officially concluded.' },
    { id: '4', time: '3 hours ago', icon: 'new_releases', iconColor: 'text-secondary', text: '@PixelDemon achieved a 50-game win streak.' },
    { id: '5', time: '5 hours ago', icon: 'group_add', iconColor: 'text-on-surface-variant', text: 'Guild The Syndicate reached Max Level.' }
  ]);

  // Tab data mock
  const data: Record<'daily' | 'weekly' | 'alltime', LeaderboardEntry[]> = {
    daily: [
      { rank: 1, username: '@GlitchZero', guild: 'Lone Wolf', xp: 42050, badge: 'Sharpshooter', avatar: '🤖' },
      { rank: 2, username: '@NeonViper', guild: 'The Syndicate', xp: 38900, badge: 'Survivor', avatar: '🦎' },
      { rank: 3, username: '@NullPointer', guild: 'NullSec', xp: 35110, badge: 'Fast Learner', avatar: '👾' },
      { rank: 4, username: '@PixelDemon', guild: 'NullSec', xp: 29000, badge: '', avatar: '😈' },
      { rank: 5, username: '@CyberKnight', guild: 'Lone Wolf', xp: 24420, badge: '', avatar: '⚔️' }
    ],
    weekly: [
      { rank: 1, username: '@PixelDemon', guild: 'NullSec', xp: 450200, badge: 'Flawless', avatar: '😈' },
      { rank: 2, username: '@NeonViper', guild: 'The Syndicate', xp: 410050, badge: 'Legendary', avatar: '🦎' },
      { rank: 3, username: '@GlitchZero', guild: 'Lone Wolf', xp: 389110, badge: 'Survivor', avatar: '🤖' },
      { rank: 4, username: '@CyberKnight', guild: 'Lone Wolf', xp: 350000, badge: '', avatar: '⚔️' },
      { rank: 5, username: '@NullPointer', guild: 'NullSec', xp: 290420, badge: '', avatar: '👾' }
    ],
    alltime: [
      { rank: 1, username: '@NeonViper', guild: 'The Syndicate', xp: 9450200, badge: 'Legendary', avatar: '🦎' },
      { rank: 2, username: '@GlitchZero', guild: 'Lone Wolf', xp: 8102050, badge: 'Sharpshooter', avatar: '🤖' },
      { rank: 3, username: '@PixelDemon', guild: 'NullSec', xp: 7890110, badge: 'Survivor', avatar: '😈' },
      { rank: 4, username: '@CyberKnight', guild: 'Lone Wolf', xp: 6500000, badge: '', avatar: '⚔️' },
      { rank: 5, username: '@NullPointer', guild: 'NullSec', xp: 5900420, badge: '', avatar: '👾' }
    ]
  };

  // Dynamically inject activities periodically to simulate live network traffic
  useEffect(() => {
    const activityPool = [
      '@CyberKnight won a tournament round vs @NullPointer.',
      '@GlitchZero level up! Reached Level 49.',
      '@PixelDemon joined the server lobby.',
      '@Operator_99 inserted 10 credits into Tic Tac Toe.',
      'Server ELO balance updated successfully.',
      '@NeonViper challenged @GlitchZero to a rematch.'
    ];

    const icons = ['swords', 'military_tech', 'cell_tower', 'stars', 'local_fire_department'];
    const colors = ['text-primary-container', 'text-secondary', 'text-tertiary', 'text-on-background'];

    const interval = setInterval(() => {
      const randomText = activityPool[Math.floor(Math.random() * activityPool.length)];
      const randomIcon = icons[Math.floor(Math.random() * icons.length)];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      
      const newAct: ActivityItem = {
        id: String(Date.now()),
        time: 'Just now',
        icon: randomIcon,
        iconColor: randomColor,
        text: randomText
      };

      setActivities(prev => [newAct, ...prev.slice(0, 5)]);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const handleTabChange = (t: 'daily' | 'weekly' | 'alltime') => {
    audioSynth.playClick();
    setTab(t);
  };

  return (
    <main className="flex-grow w-full max-w-[1600px] mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter z-10 relative bg-grid-pattern">
      {/* Left Section: Leaderboard */}
      <section className="lg:col-span-8 flex flex-col gap-8">
        {/* Header & Toggles */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="font-headline-xl text-headline-lg-mobile md:text-headline-xl text-tertiary drop-shadow-[0_0_8px_rgba(195,244,0,0.6)]">
              HALL OF FAME
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">GLOBAL RANKINGS & STANDINGS</p>
          </div>
          <div className="flex gap-4">
            {(['daily', 'weekly', 'alltime'] as const).map(t => {
              const active = tab === t;
              return (
                <button
                  key={t}
                  onClick={() => handleTabChange(t)}
                  className={`font-label-bold text-label-bold px-4 py-2 border-4 border-on-background transition-all uppercase ${
                    active
                      ? 'bg-primary-fixed-dim text-background shadow-[4px_4px_0px_0px_#ff24e4] translate-x-[-2px] translate-y-[-2px]'
                      : 'bg-surface text-on-background hover:bg-surface-container-high'
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Table Card */}
        <div className="border-8 border-on-background bg-surface shadow-[8px_8px_0px_0px_#00dce6] flex flex-col relative overflow-hidden group">
          {/* Card Header */}
          <div className="bg-primary-fixed-dim text-background border-b-8 border-on-background px-6 py-4 flex justify-between items-center group-hover:bg-secondary transition-colors duration-500">
            <span className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg tracking-tight uppercase">
              TOP OPERATORS
            </span>
            <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              trophy
            </span>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[500px]">
              <thead>
                <tr className="border-b-4 border-on-background bg-surface-container font-label-bold text-label-bold text-primary-fixed">
                  <th className="p-4 border-r-4 border-on-background w-24 text-center">RANK</th>
                  <th className="p-4 border-r-4 border-on-background">PLAYER</th>
                  <th className="p-4 border-r-4 border-on-background text-right w-36">XP SCORE</th>
                  <th className="p-4">ACHIEVEMENTS</th>
                </tr>
              </thead>
              <tbody className="font-body-md text-body-md bg-surface">
                {data[tab].map((entry) => (
                  <tr key={entry.username} className="border-b-4 border-on-background hover:bg-surface-container-high transition-colors">
                    <td className={`p-4 border-r-4 border-on-background text-center font-headline-xl text-3xl md:text-4xl ${
                      entry.rank === 1 ? 'text-tertiary drop-shadow-[0_0_4px_rgba(195,244,0,0.8)]' :
                      entry.rank === 2 ? 'text-white' :
                      entry.rank === 3 ? 'text-secondary' : 'text-on-surface-variant'
                    }`}>
                      {entry.rank}
                    </td>
                    <td className="p-4 border-r-4 border-on-background">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 border-4 border-on-background bg-surface-container-low flex items-center justify-center text-2xl font-bold">
                          {entry.avatar}
                        </div>
                        <div>
                          <span className={`font-label-bold text-label-bold block ${entry.rank === 1 ? 'text-primary-fixed' : 'text-on-background'}`}>
                            {entry.username}
                          </span>
                          <span className="text-on-surface-variant font-label-sm text-label-sm">Guild: {entry.guild}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 border-r-4 border-on-background text-right font-label-bold text-label-bold text-tertiary">
                      {entry.xp.toLocaleString()}
                    </td>
                    <td className="p-4">
                      {entry.badge && (
                        <div className="flex flex-wrap gap-2">
                          <span className={`border-2 px-2 py-1 font-label-sm text-label-sm uppercase tracking-wider ${
                            entry.badge === 'Legendary' ? 'border-tertiary bg-tertiary/10 text-tertiary' :
                            entry.badge === 'Sharpshooter' ? 'border-secondary bg-secondary/10 text-secondary' :
                            'border-primary bg-primary/10 text-primary'
                          }`}>
                            {entry.badge}
                          </span>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Load more bleep button */}
        <button 
          onClick={() => { audioSynth.playClick(); }}
          className="w-full bg-background border-8 border-on-background text-on-background font-label-bold text-label-bold uppercase py-4 shadow-[4px_4px_0px_0px_#fff] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all active:bg-on-background active:text-background"
        >
          Load Next 50 Records
        </button>
      </section>

      {/* Right Section: Activity Stream Feed */}
      <aside className="lg:col-span-4 flex flex-col gap-8 w-full">
        <div className="border-8 border-on-background bg-surface shadow-[8px_8px_0px_0px_#ff24e4] flex flex-col h-full">
          {/* Feed Header */}
          <div className="bg-secondary text-background border-b-8 border-on-background px-4 py-3 flex items-center gap-3">
            <span className="material-symbols-outlined animate-pulse" style={{ fontVariationSettings: "'FILL' 1" }}>
              cell_tower
            </span>
            <span className="font-headline-lg-mobile text-headline-lg-mobile tracking-tight uppercase">
              RECENT ACTIVITY
            </span>
          </div>

          {/* Feed Stream list */}
          <div className="flex flex-col bg-surface divide-y-4 divide-on-background max-h-[600px] overflow-y-auto">
            {activities.map(act => (
              <div key={act.id} className="p-4 hover:bg-surface-container transition-colors group cursor-pointer">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">{act.time}</span>
                  <span className={`material-symbols-outlined ${act.iconColor}`}>{act.icon}</span>
                </div>
                <p className="font-body-md text-body-md text-on-background leading-relaxed">
                  {act.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </main>
  );
};
