import { useState, useEffect } from 'react';
import { audioSynth } from './services/audio';
import { HubPage } from './components/HubPage';
import { LibraryPage } from './components/LibraryPage';
import { ChessArena } from './components/ChessArena';
import { TicTacToeArena } from './components/TicTacToeArena';
import { SnakeArena } from './components/SnakeArena';
import { RacerArena } from './components/RacerArena';
import { HallOfFame } from './components/HallOfFame';
import { UserProfile } from './components/UserProfile';

type PageType = 'hub' | 'library' | 'chess' | 'tictactoe' | 'snake' | 'racer' | 'hof' | 'profile';

function App() {
  const [page, setPage] = useState<PageType>('hub');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [onlineCount, setOnlineCount] = useState(2405);
  const [crtOn, setCrtOn] = useState(true);
  const [audioOn, setAudioOn] = useState(true);
  const [libCat, setLibCat] = useState('ALL');

  // Tick the online user count randomly for dynamic terminal atmosphere
  useEffect(() => {
    const timer = setInterval(() => {
      setOnlineCount(prev => prev + (Math.random() > 0.5 ? 1 : -1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const navigateTo = (targetPage: string) => {
    audioSynth.playClick();
    setPage(targetPage as PageType);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToCategory = (cat: string) => {
    setLibCat(cat);
    navigateTo('library');
  };

  const toggleMobileMenu = () => {
    audioSynth.playClick();
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const toggleCrt = () => {
    audioSynth.playClick();
    setCrtOn(prev => !prev);
  };

  const toggleAudio = () => {
    const nextMute = !audioSynth.isMuted;
    audioSynth.isMuted = nextMute;
    setAudioOn(!nextMute);
    if (!nextMute) {
      audioSynth.playClick();
    }
  };

  return (
    <div className={`bg-background text-on-background min-h-screen flex flex-col relative ${crtOn ? 'crt-flicker' : ''}`}>
      {/* Persistent CRT Overlay */}
      {crtOn && <div className="crt-overlay"></div>}

      {/* TopNavBar */}
      <nav className="flex justify-between items-center w-full px-4 md:px-margin-desktop py-4 sticky top-0 z-50 bg-background border-b-4 border-on-background shadow-[4px_4px_0px_0px_#00dce6]">
        <div 
          onClick={() => navigateTo('hub')}
          className="font-headline-lg text-headline-lg-mobile md:text-headline-lg font-bold text-secondary italic tracking-tighter cursor-pointer hover:scale-105 transition-transform"
        >
          ARCADIA
        </div>
        
        {/* Desktop nav links */}
        <ul className="hidden md:flex gap-8">
          <li>
            <button 
              onClick={() => navigateTo('hub')}
              className={`font-label-bold text-label-bold transition-colors uppercase ${
                page === 'hub' ? 'text-primary border-b-4 border-primary pb-1' : 'text-on-background hover:text-secondary'
              }`}
            >
              Home
            </button>
          </li>
          <li>
            <button 
              onClick={() => { setLibCat('ALL'); navigateTo('library'); }}
              className={`font-label-bold text-label-bold transition-colors uppercase ${
                page === 'library' || page === 'chess' || page === 'tictactoe' || page === 'snake' || page === 'racer'
                  ? 'text-primary border-b-4 border-primary pb-1' 
                  : 'text-on-background hover:text-secondary'
              }`}
            >
              Games
            </button>
          </li>
          <li>
            <button 
              onClick={() => navigateTo('hof')}
              className={`font-label-bold text-label-bold transition-colors uppercase ${
                page === 'hof' ? 'text-primary border-b-4 border-primary pb-1' : 'text-on-background hover:text-secondary'
              }`}
            >
              Tournaments
            </button>
          </li>
          <li>
            <button 
              onClick={() => navigateTo('profile')}
              className={`font-label-bold text-label-bold transition-colors uppercase ${
                page === 'profile' ? 'text-primary border-b-4 border-primary pb-1' : 'text-on-background hover:text-secondary'
              }`}
            >
              Profile
            </button>
          </li>
        </ul>

        {/* Live player online pill and toggles */}
        <div className="flex items-center gap-3">
          <button 
            onClick={toggleAudio} 
            className="border-2 border-on-background px-2 py-1 bg-surface-container hover:bg-surface-container-high shadow-[2px_2px_0px_0px_#ff24e4] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none flex items-center justify-center"
            title={audioOn ? 'Mute Sound' : 'Unmute Sound'}
          >
            <span className="material-symbols-outlined text-lg">{audioOn ? 'volume_up' : 'volume_off'}</span>
          </button>
          
          <button 
            onClick={toggleCrt} 
            className={`border-2 border-on-background px-2 py-1 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none flex items-center justify-center font-label-bold text-xs ${
              crtOn 
                ? 'bg-primary-container text-background shadow-[2px_2px_0px_0px_#ff24e4]' 
                : 'bg-background text-white shadow-[2px_2px_0px_0px_#00dce6]'
            }`}
            title="Toggle CRT Scanline Effect"
          >
            CRT: {crtOn ? 'ON' : 'OFF'}
          </button>

          <div className="hidden lg:block font-label-bold text-label-bold bg-primary-container text-background px-4 py-2 border-4 border-on-background shadow-[2px_2px_0px_0px_#fff]">
            {onlineCount.toLocaleString()} ONLINE
          </div>
          <button 
            onClick={toggleMobileMenu}
            className="md:hidden text-on-background border-2 border-on-background p-1 bg-surface shadow-[2px_2px_0px_0px_#00dce6] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
          >
            <span className="material-symbols-outlined">{mobileMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-[76px] left-0 w-full bg-background border-b-8 border-on-background z-40 p-6 flex flex-col gap-4 animate-slideDown shadow-[0_10px_20px_rgba(0,0,0,0.8)]">
          <button 
            onClick={() => navigateTo('hub')}
            className={`font-label-bold text-left text-xl py-2 ${page === 'hub' ? 'text-primary' : 'text-white'}`}
          >
            HOME_
          </button>
          <button 
            onClick={() => { setLibCat('ALL'); navigateTo('library'); }}
            className={`font-label-bold text-left text-xl py-2 ${page === 'library' ? 'text-primary' : 'text-white'}`}
          >
            LIBRARY_
          </button>
          <button 
            onClick={() => navigateTo('hof')}
            className={`font-label-bold text-left text-xl py-2 ${page === 'hof' ? 'text-primary' : 'text-white'}`}
          >
            LEADERBOARD_
          </button>
          <button 
            onClick={() => navigateTo('profile')}
            className={`font-label-bold text-left text-xl py-2 ${page === 'profile' ? 'text-primary' : 'text-white'}`}
          >
            USER PROFILE_
          </button>
        </div>
      )}

      {/* Middle Layout Shell: SideBar + MainContent */}
      <div className="flex flex-1">
        {/* Left SideNavBar (Desktop only) */}
        <aside className="hidden lg:flex flex-col h-[calc(100vh-80px)] sticky top-[80px] p-gutter gap-8 bg-surface-container w-64 border-r-8 border-on-background">
          <div>
            <h3 className="font-label-bold text-label-bold text-background bg-primary px-2 py-0.5 inline-block mb-4">
              CATEGORIES
            </h3>
            <ul className="flex flex-col gap-2">
              <li>
                <button 
                  onClick={() => navigateToCategory('STRATEGY')}
                  className={`flex items-center gap-3 w-full p-2 border-4 border-on-background font-label-bold text-label-bold transition-all hover:translate-x-1 ${
                    page === 'library' && libCat === 'STRATEGY'
                      ? 'bg-tertiary text-background shadow-[4px_4px_0px_0px_#ff24e4]'
                      : 'text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">grid_view</span>
                  Strategy
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateToCategory('ACTION')}
                  className={`flex items-center gap-3 w-full p-2 border-4 border-on-background font-label-bold text-label-bold transition-all hover:translate-x-1 ${
                    page === 'library' && libCat === 'ACTION'
                      ? 'bg-tertiary text-background shadow-[4px_4px_0px_0px_#ff24e4]'
                      : 'text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">sports_esports</span>
                  Action
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateToCategory('RACING')}
                  className={`flex items-center gap-3 w-full p-2 border-4 border-on-background font-label-bold text-label-bold transition-all hover:translate-x-1 ${
                    page === 'library' && libCat === 'RACING'
                      ? 'bg-tertiary text-background shadow-[4px_4px_0px_0px_#ff24e4]'
                      : 'text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">directions_car</span>
                  Racing
                </button>
              </li>
            </ul>
          </div>

          <div className="mt-4">
            <h3 className="font-label-bold text-label-bold text-background bg-primary px-2 py-0.5 inline-block mb-4">
              CLASSICS
            </h3>
            <ul className="flex flex-col gap-2">
              <li>
                <button 
                  onClick={() => navigateTo('tictactoe')}
                  className={`flex items-center gap-3 w-full p-2 border-4 border-transparent font-label-bold text-label-bold transition-all hover:translate-x-1 ${
                    page === 'tictactoe'
                      ? 'bg-surface-container-high text-secondary border-secondary shadow-[4px_4px_0px_0px_#ff24e4]'
                      : 'text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">close</span>
                  Tic Tac Toe
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('snake')}
                  className={`flex items-center gap-3 w-full p-2 border-4 border-transparent font-label-bold text-label-bold transition-all hover:translate-x-1 ${
                    page === 'snake'
                      ? 'bg-surface-container-high text-secondary border-secondary shadow-[4px_4px_0px_0px_#ff24e4]'
                      : 'text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">pest_control_rodent</span>
                  Snake
                </button>
              </li>
            </ul>
          </div>

          <div className="mt-auto">
            <button 
              onClick={() => navigateTo('chess')}
              className="btn-brutal w-full py-4 font-label-bold text-label-bold uppercase mb-8 shadow-[4px_4px_0px_0px_#00dce6] hover:bg-surface-container-high transition-colors"
            >
              PLAY CHESS
            </button>
            <ul className="flex flex-col gap-1 border-t-4 border-on-background pt-4 text-on-surface-variant font-label-sm text-label-sm">
              <li className="flex items-center gap-2 p-1 hover:text-white cursor-pointer" onClick={() => navigateTo('profile')}>
                <span className="material-symbols-outlined text-sm">settings</span> Settings
              </li>
              <li className="flex items-center gap-2 p-1 hover:text-white cursor-pointer" onClick={() => navigateTo('hub')}>
                <span className="material-symbols-outlined text-sm">help</span> Support
              </li>
            </ul>
          </div>
        </aside>

        {/* Dynamic page container */}
        <div className="flex-1 flex flex-col min-w-0">
          {page === 'hub' && <HubPage onNavigate={navigateTo} />}
          {page === 'library' && <LibraryPage activeCategory={libCat} setActiveCategory={setLibCat} onNavigate={navigateTo} />}
          {page === 'chess' && <ChessArena />}
          {page === 'tictactoe' && <TicTacToeArena />}
          {page === 'snake' && <SnakeArena />}
          {page === 'racer' && <RacerArena />}
          {page === 'hof' && <HallOfFame />}
          {page === 'profile' && <UserProfile />}
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full px-4 md:px-margin-desktop py-gutter flex flex-col items-center gap-4 bg-background border-t-8 border-on-background mt-auto">
        <div className="font-label-bold text-primary text-xl tracking-widest">ARCADIA</div>
        <div className="flex gap-6 flex-wrap justify-center">
          <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-tertiary transition-colors cursor-pointer" onClick={() => navigateTo('hub')}>Terms</a>
          <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-tertiary transition-colors cursor-pointer" onClick={() => navigateTo('hub')}>Privacy</a>
          <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-tertiary transition-colors cursor-pointer" href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a>
          <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-tertiary transition-colors cursor-pointer" href="https://discord.com" target="_blank" rel="noreferrer">Discord</a>
        </div>
        <div className="font-label-sm text-label-sm text-on-surface-variant">©1984 ARCADIA SYSTEMS INC.</div>
      </footer>
    </div>
  );
}

export default App;
