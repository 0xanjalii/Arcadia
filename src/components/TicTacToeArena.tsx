import React, { useState, useEffect } from 'react';
import { audioSynth } from '../services/audio';

type BoardVal = 'X' | 'O' | null;

export const TicTacToeArena: React.FC = () => {
  const [board, setBoard] = useState<BoardVal[]>(Array(9).fill(null));
  const [turn, setTurn] = useState<'X' | 'O'>('X');
  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);
  const [ties, setTies] = useState(0);
  const [winner, setWinner] = useState<'X' | 'O' | 'TIE' | null>(null);
  const [isCpuActive] = useState(true);

  // Check victory
  const checkWinner = (squares: BoardVal[]): 'X' | 'O' | 'TIE' | null => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
      [0, 4, 8], [2, 4, 6]             // diagonals
    ];

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a] as 'X' | 'O';
      }
    }

    if (squares.every(sq => sq !== null)) {
      return 'TIE';
    }

    return null;
  };

  const handleSquareClick = (index: number) => {
    if (board[index] || winner || (isCpuActive && turn === 'O')) return;

    makeMove(index, 'X');
  };

  const makeMove = (index: number, player: 'X' | 'O') => {
    audioSynth.playMove();
    const newBoard = [...board];
    newBoard[index] = player;
    setBoard(newBoard);

    const gameResult = checkWinner(newBoard);
    if (gameResult) {
      handleGameEnd(gameResult);
    } else {
      setTurn(player === 'X' ? 'O' : 'X');
    }
  };

  // CPU logic
  useEffect(() => {
    if (isCpuActive && turn === 'O' && !winner) {
      const timer = setTimeout(() => {
        // CPU looks for free squares
        const emptyIndices = board
          .map((val, idx) => (val === null ? idx : null))
          .filter((v): v is number => v !== null);

        if (emptyIndices.length > 0) {
          // Simple CPU AI: Check if CPU can win, or block player, else take random
          const cpuMove = getBestCpuMove(emptyIndices);
          makeMove(cpuMove, 'O');
        }
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [turn, board, winner, isCpuActive]);

  const getBestCpuMove = (emptyIndices: number[]): number => {
    // 1. Can CPU win in this move?
    for (let i = 0; i < emptyIndices.length; i++) {
      const idx = emptyIndices[i];
      const testBoard = [...board];
      testBoard[idx] = 'O';
      if (checkWinner(testBoard) === 'O') return idx;
    }

    // 2. Can player win, if so block?
    for (let i = 0; i < emptyIndices.length; i++) {
      const idx = emptyIndices[i];
      const testBoard = [...board];
      testBoard[idx] = 'X';
      if (checkWinner(testBoard) === 'X') return idx;
    }

    // 3. Take center if available
    if (emptyIndices.includes(4)) return 4;

    // 4. Default: Random choice
    const rand = Math.floor(Math.random() * emptyIndices.length);
    return emptyIndices[rand];
  };

  const handleGameEnd = (result: 'X' | 'O' | 'TIE') => {
    setWinner(result);
    if (result === 'X') {
      audioSynth.playWin();
      setWins(prev => prev + 1);
    } else if (result === 'O') {
      audioSynth.playLose();
      setLosses(prev => prev + 1);
    } else {
      audioSynth.playClick();
      setTies(prev => prev + 1);
    }
  };

  const resetBoard = () => {
    audioSynth.playCoin();
    setBoard(Array(9).fill(null));
    setWinner(null);
    setTurn('X');
  };

  return (
    <main className="flex-grow p-gutter md:p-margin-desktop flex flex-col lg:flex-row gap-margin-desktop justify-center items-center bg-grid-pattern relative">
      {/* Central Duel Arena */}
      <div className="flex flex-col gap-gutter max-w-md w-full">
        {/* Opponent Info Header */}
        <div className="border-8 border-on-background bg-surface-container p-4 flex justify-between items-center shadow-[4px_4px_0px_0px_#ff24e4]">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🤖</span>
            <div>
              <div className="font-label-bold text-label-bold text-secondary uppercase">CPU_CORE_84</div>
              <div className="font-label-sm text-label-sm text-on-surface-variant">DIFFICULTY: TERMINAL</div>
            </div>
          </div>
          <div className="font-headline-lg text-headline-lg-mobile text-secondary uppercase">
            {turn === 'O' && !winner ? 'THINKING' : 'IDLE'}
          </div>
        </div>

        {/* 3x3 Grid */}
        <div className="aspect-square w-full border-8 border-on-background bg-background shadow-[12px_12px_0px_0px_#00dce6] p-2">
          <div className="w-full h-full grid grid-cols-3 grid-rows-3 border-4 border-on-background bg-surface">
            {board.map((val, idx) => {
              const borderBottom = idx < 6 ? '4px solid #e5e2e1' : undefined;
              const borderRight = idx % 3 !== 2 ? '4px solid #e5e2e1' : undefined;

              return (
                <div
                  key={idx}
                  onClick={() => handleSquareClick(idx)}
                  className="flex items-center justify-center font-headline-xl text-5xl md:text-6xl cursor-pointer hover:bg-surface-container-high transition-colors select-none"
                  style={{ borderBottom, borderRight }}
                >
                  {val && (
                    <span 
                      className={`font-bold drop-shadow-[3px_3px_0px_#000] animate-pulse ${
                        val === 'X' ? 'text-primary-container' : 'text-secondary'
                      }`}
                    >
                      {val}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-surface-container border-4 border-on-background p-2 shadow-[2px_2px_0px_0px_#bded00]">
            <div className="font-label-sm text-label-sm text-tertiary uppercase">WINS</div>
            <div className="font-headline-lg-mobile text-2xl text-white">{wins}</div>
          </div>
          <div className="bg-surface-container border-4 border-on-background p-2 shadow-[2px_2px_0px_0px_#e5e2e1]">
            <div className="font-label-sm text-label-sm text-on-surface uppercase">TIES</div>
            <div className="font-headline-lg-mobile text-2xl text-white">{ties}</div>
          </div>
          <div className="bg-surface-container border-4 border-on-background p-2 shadow-[2px_2px_0px_0px_#ff24e4]">
            <div className="font-label-sm text-label-sm text-secondary uppercase">LOSSES</div>
            <div className="font-headline-lg-mobile text-2xl text-white">{losses}</div>
          </div>
        </div>
      </div>

      {/* Control Console */}
      <div className="max-w-md w-full lg:w-[320px] flex flex-col gap-6">
        <div className="border-8 border-on-background bg-background shadow-[8px_8px_0px_0px_#bded00]">
          <div className="bg-tertiary border-b-4 border-on-background p-3 text-background">
            <h3 className="font-label-bold text-label-bold uppercase">GAME STATUS</h3>
          </div>
          <div className="p-4 text-center">
            {winner ? (
              <div className="animate-pulse">
                {winner === 'TIE' ? (
                  <h4 className="font-headline-lg-mobile text-white uppercase">MATCH IS TIED!</h4>
                ) : (
                  <h4 className={`font-headline-lg-mobile uppercase ${winner === 'X' ? 'text-primary-container' : 'text-secondary'}`}>
                    {winner === 'X' ? 'YOU WIN! (+10 XP)' : 'CPU WINS! (-5 XP)'}
                  </h4>
                )}
              </div>
            ) : (
              <h4 className="font-headline-lg-mobile text-white uppercase">
                {turn === 'X' ? 'YOUR TURN' : 'CPU TURN'}
              </h4>
            )}

            <button
              onClick={resetBoard}
              className="btn-brutal w-full py-3 mt-6 font-label-bold text-label-bold shadow-[4px_4px_0px_0px_#bded00] hover:bg-surface-container-high transition-colors"
            >
              RESET CABINET
            </button>
          </div>
        </div>

        <div className="border-8 border-on-background bg-background p-4 shadow-[8px_8px_0px_0px_#e5e2e1] uppercase text-on-surface-variant font-label-bold text-label-sm leading-relaxed">
          <p className="text-white mb-2">OPERATOR LOG:</p>
          - PLAY SYMMETRIC X MARKS ON MATRIX<br/>
          - DEFEAT THE CPU ARCHIVE INTERFACE<br/>
          - EARN XP PROGRESSION LOG ENTRIES
        </div>
      </div>
    </main>
  );
};
