import React, { useEffect } from 'react';
import {
    ArrowUpDown,
    XCircle,
    Grid3X3,
    MousePointer2,
    EyeOff,
    Castle,
    Swords,
    Flame,
    Flag,
    Compass,
    ShieldAlert,
} from 'lucide-react';
import ChessBoard from './ChessBoard';
import PieceMoveGame from './PieceMoveGame';
import MateInOneGame from './MateInOneGame';
import KnightPathGame from './KnightPathGame';
import HangingPieceGame from './HangingPieceGame';
import { getSquareColor } from '../utils/chessLogic';

export default function GameScreen({
    mode,
    score,
    timeLeft,
    totalDuration,
    currentSquare,
    feedback,
    streak,
    sessionLog,
    onColorGuess,
    onBoardClick,
    onMateResult,
    onKnightPathResult,
    onHangingResult,
    orientation,
    onToggleOrientation,
    onQuit,
    onFinishZen,
    onSwitchMode,
    boardTheme,
    soundEnabled,
    lang,
    t,
}) {
    // Keyboard shortcuts for snappy desktop training
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

            if (e.key === 'Escape') {
                onQuit();
                return;
            }

            if (mode === 'color' && !feedback) {
                if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 's' || e.key.toLowerCase() === 'd') {
                    onColorGuess('black');
                } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'b' || e.key.toLowerCase() === 'w') {
                    onColorGuess('white');
                }
            } else if (mode !== 'color' && e.key.toLowerCase() === 'f') {
                onToggleOrientation();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [mode, feedback, onColorGuess, onToggleOrientation, onQuit]);

    const getTargetText = () => {
        if (!currentSquare) return '—';
        if (mode === 'mate_in_1') return 'MAT #1';
        if (mode === 'knight_path') return `${currentSquare.target?.file}${currentSquare.target?.rank}`;
        if (mode === 'hanging_piece') return '?!';
        if (mode === 'piece_move' && currentSquare.notation) return currentSquare.notation;
        return currentSquare.file ? `${currentSquare.file}${currentSquare.rank}` : '—';
    };

    const totalAttempts = sessionLog.length;
    const correctAttempts = sessionLog.filter((l) => l.result === 'correct').length;
    const accuracy = totalAttempts > 0 ? Math.round((correctAttempts / totalAttempts) * 100) : 100;

    const isZen = totalDuration === 0;
    const timePct = isZen ? 100 : Math.max(0, Math.min(100, (timeLeft / totalDuration) * 100));

    return (
        <div className="flex flex-col items-center w-full max-w-xl mx-auto animate-pop-in">
            {/* Main Game Panel */}
            <div className="glass-panel rounded-3xl shadow-2xl w-full relative overflow-hidden flex flex-col items-center mb-4">
                {/* Time Progress Bar */}
                {!isZen && (
                    <div className="w-full h-1.5 bg-white/5 overflow-hidden">
                        <div
                            style={{ width: `${timePct}%` }}
                            className={`h-full transition-all duration-1000 ease-linear ${
                                timeLeft <= 10 ? 'bg-rose-500' : 'bg-gradient-to-r from-aqua-dark to-aqua'
                            }`}
                        />
                    </div>
                )}

                <div className="p-4 sm:p-6 md:p-7 w-full flex flex-col items-center">
                    {/* HUD Top Bar */}
                    <div className="w-full grid grid-cols-3 items-center mb-5 pb-4 border-b border-white/[0.08]">
                        {/* Left: Score & Accuracy */}
                        <div className="flex flex-col items-start">
                            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                                {t.game.score}
                            </span>
                            <div className="flex items-baseline gap-2">
                                <span className="text-2xl sm:text-3xl font-mono font-extrabold text-aqua">
                                    {score}
                                </span>
                                {totalAttempts > 0 && (
                                    <span className="text-[11px] font-mono text-slate-400">
                                        {accuracy}%
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Center: Target */}
                        <div className="flex flex-col items-center">
                            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                                {t.game.target}
                            </span>
                            <span
                                className={`font-mono font-black tracking-tight transition-colors ${
                                    mode === 'mate_in_1' ? 'text-xl sm:text-2xl text-amber-400' : 'text-3xl sm:text-4xl'
                                } ${
                                    feedback === 'wrong'
                                        ? 'text-rose-500 animate-shake'
                                        : feedback === 'correct'
                                        ? 'text-emerald-400'
                                        : 'text-white'
                                }`}
                            >
                                {getTargetText()}
                            </span>
                        </div>

                        {/* Right: Timer or Zen Finish */}
                        <div className="flex flex-col items-end">
                            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                                {t.game.time}
                            </span>
                            {isZen ? (
                                <button
                                    onClick={onFinishZen}
                                    className="mt-0.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-aqua/15 hover:bg-aqua text-aqua hover:text-black text-xs font-bold border border-aqua/30 transition-all"
                                >
                                    <Flag className="w-3.5 h-3.5" />
                                    {t.game.endSession}
                                </button>
                            ) : (
                                <span
                                    className={`text-2xl sm:text-3xl font-mono font-extrabold ${
                                        timeLeft <= 10 ? 'text-rose-500 animate-pulse' : 'text-white'
                                    }`}
                                >
                                    {timeLeft}s
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Streak Badge */}
                    {streak >= 3 && (
                        <div className="mb-3 inline-flex items-center gap-1.5 bg-amber-500/15 border border-amber-500/40 text-amber-400 text-xs font-extrabold px-3 py-1 rounded-full">
                            <Flame className="w-3.5 h-3.5 fill-amber-400" />
                            {streak}x {t.game.streak}
                        </div>
                    )}

                    {/* MODE: COLOR GUESS */}
                    {mode === 'color' && currentSquare && (
                        <div className="w-full py-2">
                            <div className="text-center mb-6">
                                <p className="text-slate-400 text-sm font-medium">{t.game.questionColor}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    onClick={() => onColorGuess('black')}
                                    className={`h-32 sm:h-36 rounded-2xl font-extrabold text-xl sm:text-2xl transition-all active:scale-95 border-2 flex flex-col items-center justify-center gap-3 shadow-lg ${
                                        feedback === 'wrong' && getSquareColor(currentSquare.fileIdx, currentSquare.rank) === 'white'
                                            ? 'opacity-40'
                                            : ''
                                    } bg-[#131b19] hover:bg-[#1a2623] border-white/15 hover:border-aqua/60 text-slate-200`}
                                >
                                    <div className="w-9 h-9 bg-[#070b0a] rounded-lg border-2 border-slate-600 shadow-inner" />
                                    <span>{t.game.buttons.black}</span>
                                </button>
                                <button
                                    onClick={() => onColorGuess('white')}
                                    className={`h-32 sm:h-36 rounded-2xl font-extrabold text-xl sm:text-2xl transition-all active:scale-95 border-2 flex flex-col items-center justify-center gap-3 shadow-lg ${
                                        feedback === 'wrong' && getSquareColor(currentSquare.fileIdx, currentSquare.rank) === 'black'
                                            ? 'opacity-40'
                                            : ''
                                    } bg-slate-100 hover:bg-white border-slate-300 hover:border-aqua text-slate-900`}
                                >
                                    <div className="w-9 h-9 bg-white rounded-lg border-2 border-slate-300 shadow-inner" />
                                    <span>{t.game.buttons.white}</span>
                                </button>
                            </div>

                            <p className="text-[11px] text-slate-500 text-center mt-5 font-mono">
                                {t.game.shortcutsColor}
                            </p>
                        </div>
                    )}

                    {/* MODE: BOARD MODES */}
                    {(mode === 'coordinate' ||
                        mode === 'blind_coordinate' ||
                        mode === 'piece_move' ||
                        mode === 'mate_in_1' ||
                        mode === 'knight_path' ||
                        mode === 'hanging_piece') && (
                        <div className="flex flex-col items-center gap-3 relative w-full">
                            {/* Center Target Flash Overlay (re-mounts cleanly via key on each new target) */}
                            {currentSquare &&
                                mode !== 'mate_in_1' &&
                                mode !== 'knight_path' &&
                                mode !== 'hanging_piece' && (
                                <div
                                    key={`${mode}-${getTargetText()}-${sessionLog.length}`}
                                    className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none"
                                >
                                    <div className="text-6xl sm:text-7xl font-mono font-black text-amber-400 drop-shadow-[0_6px_24px_rgba(0,0,0,0.9)] animate-flash-target">
                                        {getTargetText()}
                                    </div>
                                </div>
                            )}

                            {mode === 'piece_move' ? (
                                <PieceMoveGame
                                    currentPuzzle={currentSquare}
                                    feedback={feedback}
                                    onSquareClick={onBoardClick}
                                    orientation={orientation}
                                    boardTheme={boardTheme}
                                />
                            ) : mode === 'mate_in_1' ? (
                                <MateInOneGame
                                    key={currentSquare?.id}
                                    puzzle={currentSquare}
                                    feedback={feedback}
                                    onMateResult={onMateResult}
                                    orientation={orientation}
                                    boardTheme={boardTheme}
                                    lang={lang}
                                    t={t}
                                />
                            ) : mode === 'knight_path' && currentSquare?.start ? (
                                <KnightPathGame
                                    key={currentSquare.id}
                                    puzzle={currentSquare}
                                    feedback={feedback}
                                    onPathComplete={onKnightPathResult}
                                    orientation={orientation}
                                    boardTheme={boardTheme}
                                    soundEnabled={soundEnabled}
                                    t={t}
                                />
                            ) : mode === 'hanging_piece' && currentSquare?.fen ? (
                                <HangingPieceGame
                                    key={currentSquare.id}
                                    puzzle={currentSquare}
                                    feedback={feedback}
                                    onHangingResult={onHangingResult}
                                    orientation={orientation}
                                    boardTheme={boardTheme}
                                    lang={lang}
                                    t={t}
                                />
                            ) : (
                                <ChessBoard
                                    mode={mode}
                                    orientation={orientation}
                                    currentSquare={currentSquare}
                                    feedback={feedback}
                                    onSquareClick={onBoardClick}
                                    boardTheme={boardTheme}
                                />
                            )}

                            <div className="flex flex-wrap items-center justify-center gap-2 mt-1">
                                {mode === 'blind_coordinate' && (
                                    <span className="text-amber-400 text-xs font-bold px-2.5 py-1 bg-amber-400/10 border border-amber-400/25 rounded-full">
                                        {t.game.blindActive}
                                    </span>
                                )}
                                <button
                                    onClick={onToggleOrientation}
                                    className="flex items-center gap-2 text-slate-300 hover:text-aqua text-xs font-semibold py-1.5 px-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                                >
                                    <ArrowUpDown className="w-3.5 h-3.5" />
                                    {t.game.buttons.flip} ({orientation === 'white' ? t.game.buttons.white : t.game.buttons.black})
                                </button>
                            </div>

                            <p className="text-[11px] text-slate-500 text-center font-mono hidden sm:block">
                                {t.game.shortcutsBoard}
                            </p>
                        </div>
                    )}
                </div>

                {/* Subtle Screen Edge Feedback */}
                {feedback === 'correct' && (
                    <div className="absolute inset-0 ring-2 ring-inset ring-emerald-400/60 bg-emerald-500/[0.06] pointer-events-none z-20 rounded-3xl" />
                )}
                {feedback === 'wrong' && (
                    <div className="absolute inset-0 ring-2 ring-inset ring-rose-500/60 bg-rose-500/[0.06] pointer-events-none z-20 rounded-3xl" />
                )}
            </div>

            {/* Quick Mode Switcher Bar */}
            <div className="w-full grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                <button
                    onClick={onQuit}
                    className="flex flex-col items-center justify-center p-2 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-500/25 transition-all group"
                    title={t.game.controls.quit}
                >
                    <XCircle className="w-4 h-4 mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[9px] font-bold uppercase tracking-wider">{t.game.controls.quit}</span>
                </button>

                {[
                    { id: 'color', label: t.game.controls.color, icon: Grid3X3 },
                    { id: 'coordinate', label: t.game.controls.coord, icon: MousePointer2 },
                    { id: 'piece_move', label: t.game.controls.moves, icon: Castle },
                    { id: 'blind_coordinate', label: t.game.controls.blind, icon: EyeOff },
                    { id: 'mate_in_1', label: t.game.controls.mate, icon: Swords },
                    { id: 'knight_path', label: t.game.controls.knight, icon: Compass },
                    { id: 'hanging_piece', label: t.game.controls.hanging, icon: ShieldAlert },
                ].map((item) => {
                    const active = mode === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => onSwitchMode(item.id)}
                            className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all group ${
                                active
                                    ? 'bg-aqua text-black border-aqua shadow-lg shadow-aqua/20'
                                    : 'bg-white/[0.04] text-slate-400 hover:text-white hover:bg-white/10 border-white/10'
                            }`}
                        >
                            <item.icon className="w-4 h-4 mb-1 group-hover:scale-110 transition-transform" />
                            <span className="text-[9px] font-bold uppercase tracking-wider truncate max-w-full">{item.label}</span>
                        </button>
                    );
                })}
            </div>

            <p className="text-slate-500 text-[11px] mt-2.5 text-center w-full">{t.game.warning}</p>
        </div>
    );
}
