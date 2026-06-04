import React, { useState } from 'react';
import { audioSynth } from '../services/audio';

interface GameItem {
  id: string;
  name: string;
  category: string;
  players: string;
  popularity: number;
  image: string;
  route?: string;
  version: string;
  systemCode: string;
}

interface LibraryPageProps {
  onNavigate: (page: string) => void;
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
}

export const LibraryPage: React.FC<LibraryPageProps> = ({ onNavigate, activeCategory, setActiveCategory }) => {
  const [search, setSearch] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const games: GameItem[] = [
    {
      id: 'chess',
      name: 'CYBER CHESS',
      category: 'STRATEGY',
      players: 'P1-P2',
      popularity: 94,
      image: '/images/chess_banner.png',
      route: 'chess',
      version: 'v1.4',
      systemCode: 'SYS.CHESS'
    },
    {
      id: 'tictactoe',
      name: 'TIC TAC TOE',
      category: 'CLASSIC',
      players: 'P1-P2',
      popularity: 88,
      image: '/images/tictactoe_banner.png',
      route: 'tictactoe',
      version: 'v2.0',
      systemCode: 'SYS.TTT'
    },
    {
      id: 'snake',
      name: 'CYBER SNAKE',
      category: 'ACTION',
      players: 'P1',
      popularity: 75,
      image: '/images/snake_banner.png',
      route: 'snake',
      version: 'v2.1',
      systemCode: 'SYS.CRASH'
    },
    {
      id: 'racer',
      name: 'PIXEL RACER',
      category: 'RACING',
      players: 'P1-P4',
      popularity: 82,
      image: '/images/racer_banner.png',
      route: 'racer',
      version: 'v3.1',
      systemCode: 'NET.RUN'
    },
    {
      id: 'neondrift',
      name: 'NEON DRIFT',
      category: 'RACING',
      players: 'P1-P2',
      popularity: 91,
      image: '/images/racer_banner.png',
      route: 'racer',
      version: 'v1.0',
      systemCode: 'NET.DRIFT'
    },
    {
      id: 'gridlock',
      name: 'GRID LOCK',
      category: 'STRATEGY',
      players: 'P1',
      popularity: 64,
      image: '/images/tictactoe_banner.png',
      route: 'tictactoe',
      version: 'v0.9',
      systemCode: 'CMD.EXE'
    }
  ];

  const categories = ['ALL', 'STRATEGY', 'CLASSIC', 'RACING', 'ACTION'];

  const filteredGames = games.filter(game => {
    const matchesSearch = game.name.toLowerCase().includes(search.toLowerCase()) || 
                          game.systemCode.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'ALL' || game.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleGameClick = (game: GameItem) => {
    if (game.route) {
      audioSynth.playCoin();
      onNavigate(game.route);
    } else {
      audioSynth.playError();
      setErrorMessage(`[ERROR] ${game.name} COMPILATION FAILED:\nINSERT FLOPPY DISK IN DRIVE A: TO LAUNCH!`);
    }
  };

  return (
    <main className="flex-1 p-margin-mobile md:p-margin-desktop bg-grid-pattern relative">
      {/* Error Popup Modal */}
      {errorMessage && (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center z-50 p-4">
          <div className="border-8 border-error bg-surface p-6 max-w-md w-full shadow-[8px_8px_0px_0px_#ffb4ab] text-center">
            <span className="material-symbols-outlined text-error text-6xl mb-4 animate-bounce">warning</span>
            <pre className="font-body-md text-error whitespace-pre-wrap text-left bg-background p-4 border-2 border-error mb-6">
              {errorMessage}
            </pre>
            <button 
              onClick={() => { audioSynth.playClick(); setErrorMessage(null); }}
              className="btn-brutal px-6 py-2 border-error text-error font-label-bold text-label-bold shadow-[4px_4px_0px_0px_#ffb4ab] hover:bg-surface-container-high transition-colors"
              style={{ borderColor: '#ffb4ab' }}
            >
              ACKNOWLEDGE
            </button>
          </div>
        </div>
      )}

      {/* Header Section */}
      <header className="mb-12">
        <h1 className="font-headline-xl text-headline-lg-mobile md:text-headline-xl text-primary-container mb-6 drop-shadow-[4px_4px_0_#ff24e4] uppercase tracking-tighter">
          DISCOVER GAMES
        </h1>
        
        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 w-full">
          <div className="relative flex-1">
            <input 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-background border-4 border-on-background text-on-background font-label-bold text-label-bold py-3 px-4 focus:outline-none focus:border-tertiary shadow-[4px_4px_0px_0px_#00dce6] placeholder-on-surface-variant uppercase transition-colors" 
              placeholder="SEARCH ARCHIVES..." 
              type="text"
            />
            <span className="material-symbols-outlined absolute right-4 top-3 text-on-background">search</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => { audioSynth.playClick(); setActiveCategory(cat); }}
                className={`font-label-bold text-label-bold border-2 border-on-background px-4 py-2 whitespace-nowrap active:translate-y-0.5 transition-colors ${
                  activeCategory === cat 
                    ? 'bg-primary-container text-background' 
                    : 'bg-background text-on-background hover:bg-surface-container-high'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Game Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {filteredGames.map(game => (
          <div 
            key={game.id}
            onClick={() => handleGameClick(game)}
            className="brutalist-card group relative bg-background border-8 border-on-background cursor-pointer hover:-translate-y-1 transition-all duration-200"
          >
            <div className="bg-primary-fixed-dim border-b-4 border-on-background p-2 flex justify-between items-center">
              <span className="font-label-bold text-label-bold text-background uppercase">{game.systemCode}</span>
              <span className="font-label-sm text-label-sm text-background bg-on-background px-1">{game.version}</span>
            </div>
            
            <div className="relative h-48 border-b-4 border-on-background bg-surface-container-high overflow-hidden">
              <img 
                alt={game.name} 
                className="w-full h-full object-cover filter contrast-125 saturate-150 group-hover:opacity-40 transition-opacity" 
                src={game.image}
              />
              {/* Hover Preview Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
                <span className="font-headline-lg-mobile md:font-headline-lg text-secondary-container drop-shadow-[2px_2px_0_rgba(255,255,255,1)] animate-pulse uppercase tracking-wider">
                  LIVE PREVIEW
                </span>
              </div>
            </div>

            <div className="p-4 flex flex-col gap-4 bg-surface">
              <div className="flex justify-between items-start">
                <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-on-background uppercase truncate max-w-[70%]">
                  {game.name}
                </h3>
                <div className="bg-tertiary border-2 border-on-background px-2 py-1 font-label-bold text-label-sm text-background">
                  {game.players}
                </div>
              </div>
              {/* Popularity Bar */}
              <div className="w-full">
                <div className="flex justify-between font-label-sm text-label-sm text-on-surface-variant mb-1">
                  <span>SYSTEM RATING</span>
                  <span>{game.popularity}%</span>
                </div>
                <div className="h-2 w-full bg-surface border border-on-background">
                  <div 
                    className={`h-full ${game.id === 'chess' || game.id === 'neondrift' ? 'bg-secondary-container' : 'bg-primary-container'}`} 
                    style={{ width: `${game.popularity}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredGames.length === 0 && (
        <div className="border-8 border-dashed border-outline-variant p-12 text-center text-on-surface-variant uppercase font-label-bold text-xl mt-12">
          No archives match the search vector.
        </div>
      )}
    </main>
  );
};
