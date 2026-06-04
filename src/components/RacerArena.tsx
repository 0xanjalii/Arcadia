import React, { useState, useEffect, useRef } from 'react';
import { audioSynth } from '../services/audio';

type Obstacle = {
  id: number;
  lane: number; // 0, 1, or 2
  y: number;
  speed: number;
  color: string;
};

export const RacerArena: React.FC = () => {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(4820);
  const [isGameOver, setIsGameOver] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [screenFlash, setScreenFlash] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const playerLaneRef = useRef(1); // 0 = Left, 1 = Center, 2 = Right
  const obstaclesRef = useRef<Obstacle[]>([]);
  const scoreRef = useRef(0);
  const gameSpeedRef = useRef(5); // base speed of scrolling obstacles
  const obstacleIdRef = useRef(0);

  const totalLanes = 3;

  const startGame = () => {
    audioSynth.playCoin();
    playerLaneRef.current = 1;
    obstaclesRef.current = [];
    scoreRef.current = 0;
    gameSpeedRef.current = 5;
    setScore(0);
    setIsGameOver(false);
    setHasStarted(true);
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!hasStarted || isGameOver) return;
      const key = e.key.toLowerCase();

      if ((key === 'arrowleft' || key === 'a') && playerLaneRef.current > 0) {
        audioSynth.playMove();
        playerLaneRef.current -= 1;
      } else if ((key === 'arrowright' || key === 'd') && playerLaneRef.current < totalLanes - 1) {
        audioSynth.playMove();
        playerLaneRef.current += 1;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasStarted, isGameOver]);

  // Game ticks and spawn loops
  useEffect(() => {
    if (!hasStarted || isGameOver) return;

    let animFrameId: number;
    let spawnTimer = 0;

    const gameTick = () => {
      // Clear canvas
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const w = canvas.width;
      const h = canvas.height;
      const laneWidth = w / totalLanes;

      ctx.fillStyle = '#131313';
      ctx.fillRect(0, 0, w, h);

      // Draw highway lane lines (vertical dashed)
      ctx.strokeStyle = '#3a3939';
      ctx.lineWidth = 4;
      ctx.setLineDash([20, 15]);
      for (let i = 1; i < totalLanes; i++) {
        ctx.beginPath();
        ctx.moveTo(i * laneWidth, 0);
        ctx.lineTo(i * laneWidth, h);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Spawn obstacle cars
      spawnTimer++;
      if (spawnTimer > 45) { // Spawn frequency
        spawnTimer = 0;
        const lane = Math.floor(Math.random() * totalLanes);
        const colors = ['#ff24e4', '#bded00', '#ffd7f0'];
        const randColor = colors[Math.floor(Math.random() * colors.length)];
        
        obstaclesRef.current.push({
          id: obstacleIdRef.current++,
          lane,
          y: -80,
          speed: gameSpeedRef.current + Math.random() * 2,
          color: randColor
        });
      }

      // Update obstacle positions
      const newObstacles: Obstacle[] = [];
      const pLane = playerLaneRef.current;

      for (let i = 0; i < obstaclesRef.current.length; i++) {
        const obs = obstaclesRef.current[i];
        obs.y += obs.speed;

        // Collision Check: Obstacle bounding box y range [h - 120, h - 30]
        if (obs.lane === pLane && obs.y + 60 >= h - 110 && obs.y <= h - 40) {
          handleCrash();
          return;
        }

        // Passed Check
        if (obs.y > h) {
          audioSynth.playClick();
          scoreRef.current += 10;
          setScore(scoreRef.current);
          setHighScore(prev => Math.max(prev, scoreRef.current));
          // Increase speed slightly
          gameSpeedRef.current += 0.05;
        } else {
          newObstacles.push(obs);
        }
      }
      obstaclesRef.current = newObstacles;

      // Draw obstacle cars
      obstaclesRef.current.forEach(obs => {
        const x = obs.lane * laneWidth + (laneWidth - 50) / 2;
        ctx.fillStyle = obs.color;
        ctx.fillRect(x, obs.y, 50, 70); // car box
        
        // Wheels
        ctx.fillStyle = '#0e0e0e';
        ctx.fillRect(x - 5, obs.y + 10, 5, 15);
        ctx.fillRect(x + 50, obs.y + 10, 5, 15);
        ctx.fillRect(x - 5, obs.y + 45, 5, 15);
        ctx.fillRect(x + 50, obs.y + 45, 5, 15);
      });

      // Draw player car (Electric Cyan)
      const px = pLane * laneWidth + (laneWidth - 50) / 2;
      const py = h - 100;
      ctx.fillStyle = '#00dce6';
      ctx.fillRect(px, py, 50, 70);

      // Wheels
      ctx.fillStyle = '#e5e2e1';
      ctx.fillRect(px - 5, py + 10, 5, 15);
      ctx.fillRect(px + 50, py + 10, 5, 15);
      ctx.fillRect(px - 5, py + 45, 5, 15);
      ctx.fillRect(px + 50, py + 45, 5, 15);

      // Window cockpit
      ctx.fillStyle = '#e3fdff';
      ctx.fillRect(px + 10, py + 25, 30, 15);

      animFrameId = requestAnimationFrame(gameTick);
    };

    animFrameId = requestAnimationFrame(gameTick);
    return () => cancelAnimationFrame(animFrameId);
  }, [hasStarted, isGameOver]);

  const handleCrash = () => {
    audioSynth.playLose();
    setIsGameOver(true);
    setScreenFlash(true);
    setTimeout(() => setScreenFlash(false), 200);
  };

  return (
    <main className="flex-grow p-gutter md:p-margin-desktop flex flex-col lg:flex-row gap-margin-desktop justify-center items-center bg-grid-pattern relative">
      {/* Game Cabinet */}
      <div className="flex flex-col gap-gutter max-w-md w-full">
        {/* Opponent Info Header */}
        <div className="border-8 border-on-background bg-surface-container p-4 flex justify-between items-center shadow-[4px_4px_0px_0px_#ff24e4]">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🏎️</span>
            <div>
              <div className="font-label-bold text-label-bold text-secondary uppercase">PIXEL_RACER_X1</div>
              <div className="font-label-sm text-label-sm text-on-surface-variant">LANE: 3-SECTOR WAY</div>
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
              <span className="material-symbols-outlined text-primary-fixed-dim text-6xl mb-4 animate-pulse">sports_esports</span>
              <h3 className="font-headline-xl text-headline-lg-mobile text-primary drop-shadow-[2px_2px_0px_#000] mb-6">RACER.EXE</h3>
              <button 
                onClick={startGame}
                className="btn-brutal px-8 py-3 font-label-bold text-label-bold shadow-[4px_4px_0px_0px_#00dce6] hover:bg-surface-container-high transition-colors"
              >
                START ENGINE
              </button>
            </div>
          )}

          {isGameOver && (
            <div className="absolute inset-0 bg-background/90 flex flex-col items-center justify-center p-6 text-center select-none">
              <span className="material-symbols-outlined text-error text-6xl mb-4 animate-bounce">boom</span>
              <h3 className="font-headline-xl text-headline-lg-mobile text-error drop-shadow-[2px_2px_0px_#000] mb-2">SYSTEM CRASH</h3>
              <p className="font-label-bold text-label-bold text-white mb-6 uppercase">SCORE GAINED: {score}</p>
              <button 
                onClick={startGame}
                className="btn-brutal px-8 py-3 border-error text-error shadow-[4px_4px_0px_0px_#ffb4ab] hover:bg-surface-container-high transition-colors"
                style={{ borderColor: '#ffb4ab' }}
              >
                INSERT COIN / REPLAY
              </button>
            </div>
          )}
        </div>

        {/* Scoreboard */}
        <div className="grid grid-cols-2 gap-2 text-center">
          <div className="bg-surface-container border-4 border-on-background p-2 shadow-[2px_2px_0px_0px_#bded00]">
            <div className="font-label-sm text-label-sm text-tertiary uppercase">CURRENT SCORE</div>
            <div className="font-headline-lg-mobile text-2xl text-white">{score}</div>
          </div>
          <div className="bg-surface-container border-4 border-on-background p-2 shadow-[2px_2px_0px_0px_#00dce6]">
            <div className="font-label-sm text-label-sm text-primary uppercase">HIGH SCORE RECORD</div>
            <div className="font-headline-lg-mobile text-2xl text-white">{highScore}</div>
          </div>
        </div>
      </div>

      {/* Side help console */}
      <div className="max-w-md w-full lg:w-[320px] flex flex-col gap-6">
        <div className="border-8 border-on-background bg-background p-4 shadow-[8px_8px_0px_0px_#bded00] uppercase text-on-surface-variant font-label-bold text-label-sm leading-relaxed">
          <p className="text-white mb-2">CABINET INSTRUCTIONS:</p>
          - STEER CYBER VEHICLE LEFT/RIGHT USING [LEFT/RIGHT ARROWS] OR [A/D]<br/>
          - EVADE INCOMING NEON BLOCKS TO ACCUMULATE VELOCITY SCORE<br/>
          - IMPACTING VEHICLES WILL TRIGGER PHYSICAL CRT BUFFER FAILURE<br/>
        </div>
      </div>
    </main>
  );
};
