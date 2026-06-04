import React, { useState, useEffect, useRef } from 'react';
import { audioSynth } from '../services/audio';

type Point = { x: number; y: number };

export const SnakeArena: React.FC = () => {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(1280);
  const [isGameOver, setIsGameOver] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [screenFlash, setScreenFlash] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const snakeRef = useRef<Point[]>([{ x: 10, y: 10 }]);
  const directionRef = useRef<Point>({ x: 1, y: 0 });
  const foodRef = useRef<Point>({ x: 5, y: 5 });
  const speedRef = useRef(120); // ms per tick

  const gridSize = 20; // 20x20 squares

  const startGame = () => {
    audioSynth.playCoin();
    snakeRef.current = [
      { x: 10, y: 10 },
      { x: 9, y: 10 },
      { x: 8, y: 10 }
    ];
    directionRef.current = { x: 1, y: 0 };
    setScore(0);
    setIsGameOver(false);
    setHasStarted(true);
    spawnFood();
  };

  const spawnFood = () => {
    const x = Math.floor(Math.random() * gridSize);
    const y = Math.floor(Math.random() * gridSize);
    // Ensure food doesn't spawn on snake body
    const onSnake = snakeRef.current.some(segment => segment.x === x && segment.y === y);
    if (onSnake) {
      spawnFood();
    } else {
      foodRef.current = { x, y };
    }
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!hasStarted || isGameOver) return;
      const key = e.key.toLowerCase();
      const currentDir = directionRef.current;

      let newDir: Point | null = null;
      if ((key === 'arrowup' || key === 'w') && currentDir.y === 0) {
        newDir = { x: 0, y: -1 };
      } else if ((key === 'arrowdown' || key === 's') && currentDir.y === 0) {
        newDir = { x: 0, y: 1 };
      } else if ((key === 'arrowleft' || key === 'a') && currentDir.x === 0) {
        newDir = { x: -1, y: 0 };
      } else if ((key === 'arrowright' || key === 'd') && currentDir.x === 0) {
        newDir = { x: 1, y: 0 };
      }

      if (newDir) {
        audioSynth.playMove();
        directionRef.current = newDir;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasStarted, isGameOver]);

  // Main game tick loop
  useEffect(() => {
    if (!hasStarted || isGameOver) return;

    const gameLoop = () => {
      const snake = [...snakeRef.current];
      const head = snake[0];
      const dir = directionRef.current;

      const newHead = {
        x: head.x + dir.x,
        y: head.y + dir.y
      };

      // Wall collision checks
      if (newHead.x < 0 || newHead.x >= gridSize || newHead.y < 0 || newHead.y >= gridSize) {
        handleCrash();
        return;
      }

      // Self collision checks
      const selfCollide = snake.some(segment => segment.x === newHead.x && segment.y === newHead.y);
      if (selfCollide) {
        handleCrash();
        return;
      }

      // Insert new head
      snake.unshift(newHead);

      // Check if food eaten
      if (newHead.x === foodRef.current.x && newHead.y === foodRef.current.y) {
        audioSynth.playClick();
        setScore(prev => {
          const next = prev + 10;
          if (next > highScore) setHighScore(next);
          return next;
        });
        spawnFood();
      } else {
        // Remove tail segment if food was not eaten
        snake.pop();
      }

      snakeRef.current = snake;
      draw();
      setTimeout(gameLoop, speedRef.current);
    };

    const timer = setTimeout(gameLoop, speedRef.current);
    return () => clearTimeout(timer);
  }, [hasStarted, isGameOver]);

  const handleCrash = () => {
    audioSynth.playLose();
    setIsGameOver(true);
    setScreenFlash(true);
    setTimeout(() => setScreenFlash(false), 200);
  };

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const cw = w / gridSize;
    const ch = h / gridSize;

    // Clear and draw grid background
    ctx.fillStyle = '#131313';
    ctx.fillRect(0, 0, w, h);

    // Draw grid lines
    ctx.strokeStyle = 'rgba(255,255,255,0.03)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= gridSize; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cw, 0);
      ctx.lineTo(i * cw, h);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i * ch);
      ctx.lineTo(w, i * ch);
      ctx.stroke();
    }

    // Draw food (Acid Lime circle/square)
    ctx.fillStyle = '#bded00';
    ctx.fillRect(foodRef.current.x * cw + 2, foodRef.current.y * ch + 2, cw - 4, ch - 4);
    ctx.shadowBlur = 0;

    // Draw snake body (Electric Cyan / White)
    snakeRef.current.forEach((segment, idx) => {
      ctx.fillStyle = idx === 0 ? '#e3fdff' : '#00dce6';
      ctx.strokeStyle = '#131313';
      ctx.lineWidth = 2;
      ctx.fillRect(segment.x * cw + 1, segment.y * ch + 1, cw - 2, ch - 2);
      ctx.strokeRect(segment.x * cw + 1, segment.y * ch + 1, cw - 2, ch - 2);
    });
  };

  // Initial draw loop
  useEffect(() => {
    draw();
  }, [hasStarted]);

  return (
    <main className="flex-grow p-gutter md:p-margin-desktop flex flex-col lg:flex-row gap-margin-desktop justify-center items-center bg-grid-pattern relative">
      {/* Game Cabinet */}
      <div className="flex flex-col gap-gutter max-w-md w-full">
        {/* Opponent Info Header */}
        <div className="border-8 border-on-background bg-surface-container p-4 flex justify-between items-center shadow-[4px_4px_0px_0px_#ff24e4]">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🐍</span>
            <div>
              <div className="font-label-bold text-label-bold text-secondary uppercase">CYBER_SNAKE_A8</div>
              <div className="font-label-sm text-label-sm text-on-surface-variant">GRID: 20x20 MATRIX</div>
            </div>
          </div>
          <div className="font-headline-lg text-headline-lg-mobile text-secondary uppercase">
            {score.toString().padStart(4, '0')}
          </div>
        </div>

        {/* Screen Area */}
        <div 
          className={`aspect-square w-full border-8 border-on-background bg-background shadow-[12px_12px_0px_0px_#00dce6] p-2 relative ${
            screenFlash ? 'bg-error-container' : ''
          }`}
        >
          <canvas 
            ref={canvasRef} 
            width={400} 
            height={400}
            className="w-full h-full border-4 border-on-background block"
          />

          {/* Menu Overlays */}
          {!hasStarted && (
            <div className="absolute inset-0 bg-background/90 flex flex-col items-center justify-center p-6 text-center select-none">
              <span className="material-symbols-outlined text-primary-fixed-dim text-6xl mb-4 animate-pulse">videogame_asset</span>
              <h3 className="font-headline-xl text-headline-lg-mobile text-primary drop-shadow-[2px_2px_0px_#000] mb-6">SNAKE.EXE</h3>
              <button 
                onClick={startGame}
                className="btn-brutal px-8 py-3 font-label-bold text-label-bold shadow-[4px_4px_0px_0px_#00dce6] hover:bg-surface-container-high transition-colors"
              >
                START GAME
              </button>
            </div>
          )}

          {isGameOver && (
            <div className="absolute inset-0 bg-background/90 flex flex-col items-center justify-center p-6 text-center select-none">
              <span className="material-symbols-outlined text-error text-6xl mb-4 animate-bounce">heart_broken</span>
              <h3 className="font-headline-xl text-headline-lg-mobile text-error drop-shadow-[2px_2px_0px_#000] mb-2">GAME OVER</h3>
              <p className="font-label-bold text-label-bold text-white mb-6 uppercase">FINAL SCORE: {score}</p>
              <button 
                onClick={startGame}
                className="btn-brutal px-8 py-3 border-error text-error shadow-[4px_4px_0px_0px_#ffb4ab] hover:bg-surface-container-high transition-colors"
                style={{ borderColor: '#ffb4ab' }}
              >
                TRY AGAIN
              </button>
            </div>
          )}
        </div>

        {/* Score and stats */}
        <div className="grid grid-cols-2 gap-2 text-center">
          <div className="bg-surface-container border-4 border-on-background p-2 shadow-[2px_2px_0px_0px_#bded00]">
            <div className="font-label-sm text-label-sm text-tertiary uppercase">CURRENT SCORE</div>
            <div className="font-headline-lg-mobile text-2xl text-white">{score}</div>
          </div>
          <div className="bg-surface-container border-4 border-on-background p-2 shadow-[2px_2px_0px_0px_#00dce6]">
            <div className="font-label-sm text-label-sm text-primary uppercase">CABINET HIGH SCORE</div>
            <div className="font-headline-lg-mobile text-2xl text-white">{highScore}</div>
          </div>
        </div>
      </div>

      {/* Side Help Console */}
      <div className="max-w-md w-full lg:w-[320px] flex flex-col gap-6">
        <div className="border-8 border-on-background bg-background p-4 shadow-[8px_8px_0px_0px_#bded00] uppercase text-on-surface-variant font-label-bold text-label-sm leading-relaxed">
          <p className="text-white mb-2">CABINET INSTRUCTIONS:</p>
          - USE [ARROW KEYS] OR [WASD] TO SLIDE NEON PATH<br/>
          - COLLIDE WITH GREEN ACID SECTORS FOR SCORE +10 XP<br/>
          - CRASHING INTO BORDERS OR SELF TERMINATES THE BUFFER LOG<br/>
        </div>
      </div>
    </main>
  );
};
