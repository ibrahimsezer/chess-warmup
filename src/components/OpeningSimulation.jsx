import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Chess } from 'chess.js';
import ChessBoard from './ChessBoard';
import { fenToPiecesMap } from '../utils/chessLogic';
import { ChevronLeft, ChevronRight, Play, Pause, RotateCcw, ArrowUpDown } from 'lucide-react';

export default function OpeningSimulation({ pgn, boardTheme = 'aqua', lang = 'tr' }) {
    const [game, setGame] = useState(() => new Chess());
    const [moveIndex, setMoveIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [orientation, setOrientation] = useState('white');

    const history = useMemo(() => {
        try {
            const tempGame = new Chess();
            tempGame.loadPgn(pgn);
            return tempGame.history({ verbose: true });
        } catch (e) {
            console.error('Invalid PGN:', e);
            return [];
        }
    }, [pgn]);

    const jumpToMove = useCallback(
        (targetIndex) => {
            const clamped = Math.max(0, Math.min(history.length, targetIndex));
            const nextGame = new Chess();
            for (let i = 0; i < clamped; i++) {
                nextGame.move(history[i].san);
            }
            setGame(nextGame);
            setMoveIndex(clamped);
            if (clamped >= history.length) setIsPlaying(false);
        },
        [history]
    );

    useEffect(() => {
        if (!isPlaying) return;
        const interval = setInterval(() => {
            setMoveIndex((prev) => {
                if (prev >= history.length) {
                    setIsPlaying(false);
                    return prev;
                }
                const nextIdx = prev + 1;
                const nextGame = new Chess();
                for (let i = 0; i < nextIdx; i++) {
                    nextGame.move(history[i].san);
                }
                setGame(nextGame);
                if (nextIdx >= history.length) setIsPlaying(false);
                return nextIdx;
            });
        }, 900);
        return () => clearInterval(interval);
    }, [isPlaying, history]);

    const lastMove = moveIndex > 0 ? history[moveIndex - 1] : null;
    const highlightSquares = lastMove ? [lastMove.from, lastMove.to] : [];

    return (
        <div className="flex flex-col items-center gap-4 w-full">
            <div className="w-full max-w-[330px] aspect-square">
                <ChessBoard
                    pieces={fenToPiecesMap(game)}
                    orientation={orientation}
                    isHeatmapMode={false}
                    isResponsive={true}
                    boardTheme={boardTheme}
                    highlightSquares={highlightSquares}
                    onSquareClick={() => {}}
                />
            </div>

            {/* Interactive Move Pills */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 max-w-md">
                {history.map((m, idx) => {
                    const ply = idx + 1;
                    const isActive = moveIndex === ply;
                    const moveNum = idx % 2 === 0 ? `${Math.floor(idx / 2) + 1}. ` : '';
                    return (
                        <button
                            key={`${m.san}-${idx}`}
                            onClick={() => {
                                setIsPlaying(false);
                                jumpToMove(ply);
                            }}
                            className={`px-2 py-1 rounded-lg font-mono text-xs font-bold transition-all ${
                                isActive
                                    ? 'bg-aqua text-black shadow'
                                    : 'bg-white/[0.05] text-slate-300 hover:bg-white/10 hover:text-white'
                            }`}
                        >
                            {moveNum}
                            {m.san}
                        </button>
                    );
                })}
            </div>

            {/* Playback Controls */}
            <div className="flex items-center gap-2 bg-black/40 p-2 rounded-2xl border border-white/10 shadow-lg">
                <button
                    onClick={() => {
                        setIsPlaying(false);
                        jumpToMove(0);
                    }}
                    title={lang === 'tr' ? 'Başa Sar' : 'Reset'}
                    aria-label="Reset"
                    className="p-2 hover:bg-white/10 rounded-xl text-slate-400 hover:text-white transition-all active:scale-95"
                >
                    <RotateCcw className="w-4 h-4" />
                </button>
                <button
                    onClick={() => {
                        setIsPlaying(false);
                        jumpToMove(moveIndex - 1);
                    }}
                    disabled={moveIndex === 0}
                    title={lang === 'tr' ? 'Önceki Hamle' : 'Previous Move'}
                    aria-label="Previous Move"
                    className="p-2 hover:bg-white/10 rounded-xl text-slate-400 hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none active:scale-95"
                >
                    <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                    onClick={() => {
                        if (moveIndex >= history.length) jumpToMove(0);
                        setIsPlaying((p) => !p);
                    }}
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                    className={`px-3.5 py-2 rounded-xl border transition-all active:scale-95 flex items-center gap-1.5 text-xs font-bold ${
                        isPlaying
                            ? 'bg-amber-500/15 border-amber-500/40 text-amber-400 hover:bg-amber-500/25'
                            : 'bg-aqua/15 border-aqua/40 text-aqua hover:bg-aqua/25'
                    }`}
                >
                    {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                    <span className="font-mono">
                        {moveIndex}/{history.length}
                    </span>
                </button>

                <button
                    onClick={() => {
                        setIsPlaying(false);
                        jumpToMove(moveIndex + 1);
                    }}
                    disabled={moveIndex === history.length}
                    title={lang === 'tr' ? 'Sonraki Hamle' : 'Next Move'}
                    aria-label="Next Move"
                    className="p-2 hover:bg-white/10 rounded-xl text-slate-400 hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none active:scale-95"
                >
                    <ChevronRight className="w-5 h-5" />
                </button>
                <button
                    onClick={() => setOrientation((o) => (o === 'white' ? 'black' : 'white'))}
                    title={lang === 'tr' ? 'Tahtayı Çevir' : 'Flip Board'}
                    aria-label="Flip Board"
                    className="p-2 hover:bg-white/10 rounded-xl text-slate-400 hover:text-aqua transition-all active:scale-95"
                >
                    <ArrowUpDown className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}
