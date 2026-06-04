import React, { useState } from 'react';
import { audioSynth } from '../services/audio';

type PieceType = 'r' | 'n' | 'b' | 'q' | 'k' | 'p' | null;
type PieceColor = 'w' | 'b' | null;

interface ChessPiece {
  type: PieceType;
  color: PieceColor;
  char: string;
}

type BoardState = (ChessPiece | null)[][];

// Initial board setup
const initialBoard = (): BoardState => {
  const b = (type: PieceType, char: string): ChessPiece => ({ type, color: 'b', char });
  const w = (type: PieceType, char: string): ChessPiece => ({ type, color: 'w', char });

  return [
    [b('r','♜'), b('n','♞'), b('b','♝'), b('q','♛'), b('k','♚'), b('b','♝'), b('n','♞'), b('r','♜')],
    [b('p','♟'), b('p','♟'), b('p','♟'), b('p','♟'), b('p','♟'), b('p','♟'), b('p','♟'), b('p','♟')],
    Array(8).fill(null),
    Array(8).fill(null),
    Array(8).fill(null),
    Array(8).fill(null),
    [w('p','♙'), w('p','♙'), w('p','♙'), w('p','♙'), w('p','♙'), w('p','♙'), w('p','♙'), w('p','♙')],
    [w('r','♖'), w('n','♘'), w('b','♗'), w('q','♕'), w('k','♔'), w('b','♗'), w('n','♘'), w('r','♖')]
  ];
};

interface MoveLog {
  num: number;
  white: string;
  black: string;
}

export const ChessArena: React.FC = () => {
  const [board, setBoard] = useState<BoardState>(initialBoard());
  const [selected, setSelected] = useState<{ row: number; col: number } | null>(null);
  const [turn, setTurn] = useState<'w' | 'b'>('w');
  const [moves, setMoves] = useState<MoveLog[]>([
    { num: 1, white: 'e4', black: 'e5' },
    { num: 2, white: 'Nf3', black: 'Nc6' },
    { num: 3, white: 'Bc4', black: 'Bc5' }
  ]);
  const [whiteElo, setWhiteElo] = useState(1450);
  const [blackElo, setBlackElo] = useState(1480);
  const [capturedWhite, setCapturedWhite] = useState<string[]>([]);
  const [capturedBlack, setCapturedBlack] = useState<string[]>([]);
  const [isWinner, setIsWinner] = useState<string | null>(null);

  const getAlgebraicNotation = (toRow: number, toCol: number, piece: ChessPiece) => {
    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];
    const pChar = piece.type === 'p' ? '' : piece.type?.toUpperCase() || '';
    return `${pChar}${files[toCol]}${ranks[toRow]}`;
  };

  const isValidMove = (
    fromRow: number,
    fromCol: number,
    toRow: number,
    toCol: number,
    piece: ChessPiece,
    boardState: BoardState
  ): boolean => {
    // 1. Cannot capture own piece
    const target = boardState[toRow][toCol];
    if (target && target.color === piece.color) return false;

    const rowDiff = Math.abs(toRow - fromRow);
    const colDiff = Math.abs(toCol - fromCol);

    switch (piece.type) {
      case 'p': { // Pawn
        const direction = piece.color === 'w' ? -1 : 1;
        const startRow = piece.color === 'w' ? 6 : 1;

        // 1 step forward
        if (toCol === fromCol && toRow === fromRow + direction) {
          return !target;
        }
        // 2 steps forward from start
        if (fromRow === startRow && toCol === fromCol && toRow === fromRow + 2 * direction) {
          const middleRow = fromRow + direction;
          return !boardState[middleRow][fromCol] && !target;
        }
        // Diagonal capture
        if (colDiff === 1 && toRow === fromRow + direction) {
          return !!target && target.color !== piece.color;
        }
        return false;
      }

      case 'r': { // Rook
        if (fromRow !== toRow && fromCol !== toCol) return false;
        
        // Check clear path
        if (fromRow === toRow) {
          const step = toCol > fromCol ? 1 : -1;
          for (let c = fromCol + step; c !== toCol; c += step) {
            if (boardState[fromRow][c]) return false;
          }
        } else {
          const step = toRow > fromRow ? 1 : -1;
          for (let r = fromRow + step; r !== toRow; r += step) {
            if (boardState[r][fromCol]) return false;
          }
        }
        return true;
      }

      case 'b': { // Bishop
        if (rowDiff !== colDiff) return false;

        // Check clear path
        const stepRow = toRow > fromRow ? 1 : -1;
        const stepCol = toCol > fromCol ? 1 : -1;
        let r = fromRow + stepRow;
        let c = fromCol + stepCol;
        while (r !== toRow && c !== toCol) {
          if (boardState[r][c]) return false;
          r += stepRow;
          c += stepCol;
        }
        return true;
      }

      case 'n': { // Knight
        return (rowDiff === 2 && colDiff === 1) || (rowDiff === 1 && colDiff === 2);
      }

      case 'q': { // Queen
        const isStraight = fromRow === toRow || fromCol === toCol;
        const isDiagonal = rowDiff === colDiff;
        if (!isStraight && !isDiagonal) return false;

        // Check clear path
        if (isStraight) {
          if (fromRow === toRow) {
            const step = toCol > fromCol ? 1 : -1;
            for (let c = fromCol + step; c !== toCol; c += step) {
              if (boardState[fromRow][c]) return false;
            }
          } else {
            const step = toRow > fromRow ? 1 : -1;
            for (let r = fromRow + step; r !== toRow; r += step) {
              if (boardState[r][fromCol]) return false;
            }
          }
        } else {
          const stepRow = toRow > fromRow ? 1 : -1;
          const stepCol = toCol > fromCol ? 1 : -1;
          let r = fromRow + stepRow;
          let c = fromCol + stepCol;
          while (r !== toRow && c !== toCol) {
            if (boardState[r][c]) return false;
            r += stepRow;
            c += stepCol;
          }
        }
        return true;
      }

      case 'k': { // King
        return rowDiff <= 1 && colDiff <= 1;
      }

      default:
        return false;
    }
  };

  const handleSquareClick = (row: number, col: number) => {
    if (isWinner) return;

    const clicked = board[row][col];

    // Select a piece
    if (clicked && clicked.color === turn) {
      audioSynth.playClick();
      setSelected({ row, col });
      return;
    }

    // Move piece if one is selected
    if (selected) {
      const piece = board[selected.row][selected.col];
      if (!piece) return;

      // Validate move
      if (!isValidMove(selected.row, selected.col, row, col, piece, board)) {
        audioSynth.playError();
        return;
      }

      // Handle capture
      const target = board[row][col];
      if (target) {
        if (target.color === 'w') {
          setCapturedWhite(prev => [...prev, target.char]);
        } else {
          setCapturedBlack(prev => [...prev, target.char]);
        }
      }

      // Execute move
      const newBoard = board.map(r => [...r]);
      newBoard[row][col] = piece;
      newBoard[selected.row][selected.col] = null;

      audioSynth.playMove();

      // Log the move
      const moveNote = getAlgebraicNotation(row, col, piece);
      if (turn === 'w') {
        const newMoveNum = moves.length + 1;
        setMoves(prev => [...prev, { num: newMoveNum, white: moveNote, black: '...' }]);
      } else {
        setMoves(prev => {
          const updated = [...prev];
          if (updated.length > 0) {
            updated[updated.length - 1].black = moveNote;
          }
          return updated;
        });
      }

      setBoard(newBoard);
      setSelected(null);
      setTurn(turn === 'w' ? 'b' : 'w');

      // Check simple checkmate simulation on king capture
      if (target && target.type === 'k') {
        audioSynth.playWin();
        const winner = target.color === 'w' ? 'CYBER_KNIGHT' : 'PLAYER_ONE';
        setIsWinner(winner);
        if (winner === 'PLAYER_ONE') {
          setWhiteElo(prev => prev + 25);
          setBlackElo(prev => prev - 25);
        } else {
          setWhiteElo(prev => prev - 25);
          setBlackElo(prev => prev + 25);
        }
      }
    }
  };

  const restartMatch = () => {
    audioSynth.playCoin();
    setBoard(initialBoard());
    setSelected(null);
    setTurn('w');
    setIsWinner(null);
    setCapturedWhite([]);
    setCapturedBlack([]);
    setMoves([
      { num: 1, white: 'e4', black: 'e5' },
      { num: 2, white: 'Nf3', black: 'Nc6' },
      { num: 3, white: 'Bc4', black: 'Bc5' }
    ]);
  };

  const resignMatch = () => {
    if (isWinner) return;
    audioSynth.playLose();
    const winner = turn === 'w' ? 'CYBER_KNIGHT' : 'PLAYER_ONE';
    setIsWinner(winner);
    if (winner === 'PLAYER_ONE') {
      setWhiteElo(prev => prev + 25);
      setBlackElo(prev => prev - 25);
    } else {
      setWhiteElo(prev => prev - 25);
      setBlackElo(prev => prev + 25);
    }
  };

  return (
    <main className="flex-grow p-gutter md:p-margin-desktop flex flex-col xl:flex-row gap-margin-desktop bg-grid-pattern relative">
      {/* Winner Modal */}
      {isWinner && (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center z-50 p-4">
          <div className="border-8 border-tertiary bg-surface p-8 max-w-md w-full shadow-[8px_8px_0px_0px_#bded00] text-center">
            <span className="material-symbols-outlined text-tertiary text-6xl mb-4 animate-bounce">emoji_events</span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-tertiary mb-2 uppercase">
              VICTORY!
            </h2>
            <p className="font-label-bold text-label-bold text-white mb-6 uppercase">
              {isWinner} WINS THE ARENA DUEL
            </p>
            <button 
              onClick={restartMatch}
              className="btn-brutal px-8 py-3 border-tertiary text-tertiary font-label-bold text-label-bold shadow-[4px_4px_0px_0px_#bded00] hover:bg-surface-container-high transition-colors"
              style={{ borderColor: '#bded00' }}
            >
              PLAY AGAIN
            </button>
          </div>
        </div>
      )}

      {/* Chess Play Grid Area */}
      <div className="flex-1 flex flex-col gap-gutter max-w-4xl mx-auto xl:mx-0 w-full">
        {/* Opponent Info Header */}
        <div className="border-8 border-on-background bg-surface-container p-4 flex justify-between items-center shadow-[4px_4px_0px_0px_#00dce6]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 border-4 border-secondary bg-surface-container-low flex items-center justify-center font-bold text-2xl text-secondary">
              🤖
            </div>
            <div>
              <div className="font-label-bold text-label-bold text-secondary uppercase">CYBER_KNIGHT</div>
              <div className="font-label-sm text-label-sm text-on-surface-variant">ELO: {blackElo}</div>
            </div>
          </div>
          <div className="font-label-bold text-label-sm text-on-surface-variant flex gap-2">
            {capturedWhite.map((c, i) => (
              <span key={i} className="text-secondary opacity-80 text-lg">{c}</span>
            ))}
          </div>
          <div className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-secondary">
            {turn === 'b' ? 'THINKING' : 'READY'}
          </div>
        </div>

        {/* Board Container */}
        <div className="aspect-square w-full max-w-[800px] border-8 border-on-background bg-background shadow-[16px_16px_0px_0px_#ff24e4] p-2 mx-auto">
          <div className="w-full h-full grid grid-cols-8 grid-rows-8 border-4 border-on-background bg-surface" id="chess-board">
            {board.map((rowArr, rowIndex) =>
              rowArr.map((piece, colIndex) => {
                const isDark = (rowIndex + colIndex) % 2 === 1;
                const isSelected = selected?.row === rowIndex && selected?.col === colIndex;
                return (
                  <div
                    key={`${rowIndex}-${colIndex}`}
                    onClick={() => handleSquareClick(rowIndex, colIndex)}
                    className={`chess-square flex items-center justify-center font-headline-xl text-3xl md:text-4xl lg:text-5xl ${
                      isDark ? 'bg-surface-container-high' : 'bg-surface'
                    } ${isSelected ? 'bg-primary-container/40 ring-4 ring-primary-container' : ''}`}
                    style={{
                      borderBottom: rowIndex < 7 ? '2px solid #2a2a2a' : undefined,
                      borderRight: colIndex < 7 ? '2px solid #2a2a2a' : undefined,
                    }}
                  >
                    {piece && (
                      <span 
                        className={`chess-piece cursor-pointer select-none drop-shadow-[2px_2px_0px_#000] ${
                          piece.color === 'w' ? 'text-primary-container' : 'text-secondary'
                        }`}
                      >
                        {piece.char}
                      </span>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Player Info Footer */}
        <div className="border-8 border-on-background bg-surface-container p-4 flex justify-between items-center shadow-[4px_4px_0px_0px_#ff24e4]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 border-4 border-primary-container bg-surface-container-low flex items-center justify-center font-bold text-2xl text-primary-container">
              👤
            </div>
            <div>
              <div className="font-label-bold text-label-bold text-primary-container uppercase">PLAYER_ONE</div>
              <div className="font-label-sm text-label-sm text-on-surface-variant">ELO: {whiteElo}</div>
            </div>
          </div>
          <div className="font-label-bold text-label-sm text-on-surface-variant flex gap-2">
            {capturedBlack.map((c, i) => (
              <span key={i} className="text-primary-container opacity-80 text-lg">{c}</span>
            ))}
          </div>
          <div className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary-container">
            {turn === 'w' ? 'YOUR MOVE' : 'WAITING'}
          </div>
        </div>
      </div>

      {/* Right Column controls */}
      <div className="w-full xl:w-[360px] flex flex-col gap-margin-desktop">
        {/* Controls Card */}
        <div className="border-8 border-on-background bg-background flex flex-col shadow-[8px_8px_0px_0px_#00dce6]">
          <div className="bg-primary-container border-b-4 border-on-background p-3">
            <h3 className="font-label-bold text-label-bold text-background uppercase tracking-wider">COMMAND CENTER</h3>
          </div>
          <div className="p-gutter flex flex-col gap-4">
            <button 
              onClick={restartMatch}
              className="btn-brutal w-full py-4 font-label-bold text-label-bold flex justify-center items-center gap-2 shadow-[4px_4px_0px_0px_#00dce6] hover:bg-surface-container-high transition-colors"
            >
              <span className="material-symbols-outlined text-lg">restart_alt</span>
              RESTART MATCH
            </button>
            <button 
              onClick={resignMatch}
              className="btn-brutal w-full py-4 font-label-bold text-label-bold flex justify-center items-center gap-2 border-error text-error shadow-[4px_4px_0px_0px_#ffb4ab] hover:bg-surface-container-high transition-colors"
              style={{ borderColor: '#ffb4ab' }}
            >
              <span className="material-symbols-outlined text-lg">flag</span>
              RESIGN MATCH
            </button>
          </div>
        </div>

        {/* Move History log */}
        <div className="border-8 border-on-background bg-background flex flex-col flex-grow min-h-[250px] shadow-[8px_8px_0px_0px_#ff24e4]">
          <div className="bg-secondary border-b-4 border-on-background p-3 flex justify-between items-center">
            <h3 className="font-label-bold text-label-bold text-background uppercase tracking-wider">TRANSMISSION LOG</h3>
            <span className="material-symbols-outlined text-background">history</span>
          </div>
          <div className="p-4 flex flex-col gap-2 overflow-y-auto font-body-md text-body-md text-on-background max-h-[300px] h-[300px]">
            {moves.map((move, i) => (
              <div key={i} className="flex justify-between border-b-2 border-surface-container-high pb-1">
                <span className="text-on-surface-variant w-8">{move.num}.</span>
                <span className="text-primary-container flex-1">{move.white}</span>
                <span className="text-secondary flex-1">{move.black}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};
