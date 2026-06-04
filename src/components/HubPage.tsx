import React, { useEffect, useState } from 'react';
import { audioSynth } from '../services/audio';

interface HubPageProps {
  onNavigate: (page: string) => void;
}

export const HubPage: React.FC<HubPageProps> = ({ onNavigate }) => {
  const [onlinePlayers, setOnlinePlayers] = useState(2405);
  const [cumulativeScore, setCumulativeScore] = useState(9999999999);

  // Tick the numbers randomly for live retro system feel
  useEffect(() => {
    const playerInterval = setInterval(() => {
      setOnlinePlayers(prev => prev + (Math.random() > 0.5 ? 1 : -1));
    }, 4000);

    const scoreInterval = setInterval(() => {
      setCumulativeScore(prev => prev + Math.floor(Math.random() * 42));
    }, 2000);

    return () => {
      clearInterval(playerInterval);
      clearInterval(scoreInterval);
    };
  }, []);

  const handlePlayNow = () => {
    audioSynth.playCoin();
    onNavigate('chess');
  };

  const handleExplore = () => {
    audioSynth.playClick();
    onNavigate('library');
  };

  return (
    <div className="flex-1 min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-[480px] md:h-[600px] flex flex-col items-center justify-center border-b-8 border-on-background overflow-hidden px-4" 
        style={{
          backgroundImage: 'radial-gradient(circle at center, #1a1a1a 0%, #0a0a0a 100%), linear-gradient(0deg, transparent 24%, rgba(0, 220, 230, 0.08) 25%, rgba(0, 220, 230, 0.08) 26%, transparent 27%, transparent 74%, rgba(0, 220, 230, 0.08) 75%, rgba(0, 220, 230, 0.08) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 220, 230, 0.08) 25%, rgba(0, 220, 230, 0.08) 26%, transparent 27%, transparent 74%, rgba(0, 220, 230, 0.08) 75%, rgba(0, 220, 230, 0.08) 76%, transparent 77%, transparent)', 
          backgroundSize: '100% 100%, 50px 50px, 50px 50px'
        }}
      >
        <h1 
          className="font-headline-xl text-headline-xl md:text-[100px] lg:text-[130px] font-extrabold text-white glitch-text tracking-tighter mb-8 z-10 select-none text-center" 
          data-text="ARCADIA"
        >
          ARCADIA
        </h1>
        
        <div className="flex flex-col sm:flex-row gap-4 md:gap-8 z-10 w-full max-w-md sm:max-w-2xl px-6">
          <button 
            onClick={handlePlayNow}
            className="btn-brutal flex-1 px-6 py-4 font-headline-lg-mobile md:font-headline-lg text-primary uppercase shadow-[8px_8px_0px_0px_#00dce6] hover:bg-surface-container-high transition-colors"
          >
            INSERT COIN / PLAY
          </button>
          <button 
            onClick={handleExplore}
            className="btn-brutal flex-1 px-6 py-4 font-headline-lg-mobile md:font-headline-lg text-secondary uppercase shadow-[8px_8px_0px_0px_#ff24e4] border-secondary text-secondary hover:bg-surface-container-high transition-colors"
            style={{ borderColor: '#ff24e4' }}
          >
            EXPLORE LIBRARY
          </button>
        </div>

        {/* Stats Bar Overlay */}
        <div className="absolute bottom-0 w-full bg-surface-container-high border-t-4 border-on-background py-3 px-4 md:px-margin-desktop flex flex-col md:flex-row justify-between items-center gap-2 z-10">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-tertiary-container rounded-full animate-pulse"></div>
            <span className="font-label-bold text-label-bold text-tertiary">
              LIVE: {onlinePlayers.toLocaleString()} PLAYERS ONLINE
            </span>
          </div>
          <div className="font-label-bold text-label-sm md:text-label-bold text-secondary uppercase tracking-wider text-center">
            CUMULATIVE SCORE: {cumulativeScore.toLocaleString()}
          </div>
        </div>
      </section>

      {/* Featured Content */}
      <section className="p-margin-mobile md:p-margin-desktop bg-grid-pattern">
        <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-white mb-8 border-b-4 border-white inline-block pb-2">
          FEATURED ARCHIVES
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Game Card 1 */}
          <div className="brutal-card group flex flex-col justify-between">
            <div>
              <div className="bg-primary-fixed-dim border-b-4 border-white p-2 font-label-bold text-label-bold text-background uppercase flex justify-between items-center">
                <span>CYBER CHESS</span>
                <span className="bg-background text-primary-fixed px-1 font-label-sm text-label-sm">v1.4</span>
              </div>
              <div 
                className="h-48 bg-surface-container flex items-center justify-center relative overflow-hidden bg-cover bg-center border-b-4 border-white"
                style={{ backgroundImage: "url('/images/chess_banner.png')" }}
              >
                <div className="absolute inset-0 bg-black bg-opacity-65 group-hover:bg-opacity-35 transition-all"></div>
                <span className="font-headline-lg text-headline-lg text-primary drop-shadow-[2px_2px_0px_#000] relative z-10 group-hover:scale-110 transition-transform">CHESS</span>
              </div>
            </div>
            <div className="p-4 flex justify-between items-center bg-surface">
              <span className="font-label-sm text-label-sm px-2 py-1 bg-surface-container-high border-2 border-white">STRATEGY</span>
              <button 
                onClick={() => { audioSynth.playCoin(); onNavigate('chess'); }}
                className="font-label-bold text-label-bold text-primary hover:text-white transition-colors flex items-center gap-1 active:translate-x-0.5"
              >
                PLAY NOW <span className="material-symbols-outlined text-lg">play_arrow</span>
              </button>
            </div>
          </div>

          {/* Game Card 2 */}
          <div className="brutal-card group flex flex-col justify-between">
            <div>
              <div className="bg-secondary border-b-4 border-white p-2 font-label-bold text-label-bold text-background uppercase flex justify-between items-center">
                <span>TIC TAC TOE</span>
                <span className="bg-background text-secondary-fixed px-1 font-label-sm text-label-sm">v2.0</span>
              </div>
              <div 
                className="h-48 bg-surface-container flex items-center justify-center relative overflow-hidden bg-cover bg-center border-b-4 border-white"
                style={{ backgroundImage: "url('/images/tictactoe_banner.png')" }}
              >
                <div className="absolute inset-0 bg-black bg-opacity-65 group-hover:bg-opacity-35 transition-all"></div>
                <span className="font-headline-lg text-headline-lg text-secondary drop-shadow-[2px_2px_0px_#000] relative z-10 group-hover:scale-110 transition-transform">X / O</span>
              </div>
            </div>
            <div className="p-4 flex justify-between items-center bg-surface">
              <span className="font-label-sm text-label-sm px-2 py-1 bg-surface-container-high border-2 border-white">CLASSIC</span>
              <button 
                onClick={() => { audioSynth.playCoin(); onNavigate('tictactoe'); }}
                className="font-label-bold text-label-bold text-secondary hover:text-white transition-colors flex items-center gap-1 active:translate-x-0.5"
              >
                PLAY NOW <span className="material-symbols-outlined text-lg">play_arrow</span>
              </button>
            </div>
          </div>

          {/* Trending List */}
          <div className="brutal-card md:col-span-2 lg:col-span-1">
            <div className="bg-tertiary border-b-8 border-white p-2 font-label-bold text-label-bold text-background uppercase">
              TRENDING OPERATORS
            </div>
            <ul className="flex flex-col divide-y-4 divide-white bg-surface">
              <li 
                onClick={() => { audioSynth.playClick(); onNavigate('hof'); }}
                className="flex items-center gap-4 p-4 hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                <div className="w-12 h-12 bg-primary-container border-2 border-white flex items-center justify-center font-headline-lg-mobile text-headline-lg-mobile text-background">
                  1
                </div>
                <div className="flex-1">
                  <h4 className="font-label-bold text-label-bold">@NeonViper</h4>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">9.4M XP SCORE</p>
                </div>
              </li>
              <li 
                onClick={() => { audioSynth.playClick(); onNavigate('hof'); }}
                className="flex items-center gap-4 p-4 hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                <div className="w-12 h-12 bg-secondary-container border-2 border-white flex items-center justify-center font-headline-lg-mobile text-headline-lg-mobile text-background">
                  2
                </div>
                <div className="flex-1">
                  <h4 className="font-label-bold text-label-bold">@GlitchZero</h4>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">8.1M XP SCORE</p>
                </div>
              </li>
              <li 
                onClick={() => { audioSynth.playClick(); onNavigate('hof'); }}
                className="flex items-center gap-4 p-4 hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                <div className="w-12 h-12 bg-tertiary-container border-2 border-white flex items-center justify-center font-headline-lg-mobile text-headline-lg-mobile text-background">
                  3
                </div>
                <div className="flex-1">
                  <h4 className="font-label-bold text-label-bold">@PixelDemon</h4>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">7.8M XP SCORE</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
