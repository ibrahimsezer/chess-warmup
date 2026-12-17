import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
    CalendarCheck,
    XCircle,
    Copy,
    Check,
    Home,
    Trophy,
    Flame,
    ArrowUpDown,
} from 'lucide-react';
import { generateDailyChallenge, buildDailyShareText, getTodayKey } from '../utils/dailyChallenge';
import { getSquareColor } from '../utils/chessLogic';
import { playSound } from '../utils/sound';
import ChessBoard from './ChessBoard';
import PieceMoveGame from './PieceMoveGame';
import MateInOneGame from './MateInOneGame';

export default function DailyChallengeScreen({
    boardTheme,
    soundEnabled,
    onComplete,
    onQuit,
    lang,
    t,
}) {
    const daily = useMemo(() => generateDailyChallenge(getTodayKey()), []);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [results, setResults] = useState([]); // Array of 'correct' | 'wrong'
    const [score, setScore] = useState(0);
    const [streak, setStreak] = useState(0);
    const [bestStreak, setBestStreak] = useState(0);
    const [feedback, setFeedback] = useState(null);
    const [orientation, setOrientation] = useState('white');
    const [finished, setFinished] = useState(false);
    const [copied, setCopied] = useState(false);

    const timerRef = useRef(null);

    useEffect(() => {
        return () => clearTimeout(timerRef.current);
    }, []);

    const currentQ = daily.questions[currentIndex];
    const totalQuestions = daily.questions.length;

    const advance = (isCorrect, isMate = false) => {
        if (feedback || finished) return;

        const nextResults = [...results, isCorrect ? 'correct' : 'wrong'];
        const points = isCorrect ? (isMate ? 25 : 15) + streak * 2 : 0;
        const nextScore = score + points;
        const nextStreak = isCorrect ? streak + 1 : 0;
        const nextBest = Math.max(bestStreak, nextStreak);

        setResults(nextResults);
        setScore(nextScore);
        setStreak(nextStreak);
        setBestStreak(nextBest);
        setFeedback(isCorrect ? 'correct' : 'wrong');

        playSound(isCorrect ? (isMate ? 'mate' : 'correct') : 'wrong', soundEnabled);

        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
            setFeedback(null);
            if (currentIndex + 1 >= totalQuestions) {
                setFinished(true);
                playSound('gameover', soundEnabled);
                if (onComplete) {
                    onComplete({
                        dateKey: daily.dateKey,
                        results: nextResults,
                        score: nextScore,
                        correct: nextResults.filter((r) => r === 'correct').length,
                        wrong: nextResults.filter((r) => r === 'wrong').length,
                        bestStreak: nextBest,
                    });
                }
            } else {
                const nextQ = daily.questions[currentIndex + 1];
                setCurrentIndex((i) => i + 1);
                if (nextQ.kind === 'mate_in_1' && nextQ.data?.turn) {
                    setOrientation(nextQ.data.turn === 'w' ? 'white' : 'black');
                } else {
                    setOrientation('white');
                }
            }
        }, isCorrect ? (isMate ? 700 : 320) : 700);
    };

    const handleColorGuess = (color) => {
        if (!currentQ || currentQ.kind !== 'color') return;
        const actual = getSquareColor(currentQ.data.fileIdx, currentQ.data.rank);
        advance(color === actual);
    };

    const handleBoardClick = (fileIdx, rank) => {
        if (!currentQ || feedback) return;
        playSound('click', soundEnabled);

        if (currentQ.kind === 'coordinate') {
            advance(fileIdx === currentQ.data.fileIdx && rank === currentQ.data.rank);
        } else if (currentQ.kind === 'piece_move') {
            advance(
                fileIdx === currentQ.data.target.fileIdx &&
                    rank === currentQ.data.target.rank
            );
        }
    };

    const handleMateResult = (isMate) => {
        advance(isMate, true);
    };

    const handleCopyShare = async () => {
        const text = buildDailyShareText(daily.dateKey, results, score, lang);
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            // Fallback textarea copy
            const ta = document.createElement('textarea');
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        }
    };

    // FINISHED SUMMARY WITH WORDLE-STYLE EMOJI GRID
    if (finished) {
        const correctCount = results.filter((r) => r === 'correct').length;
        const accuracy = Math.round((correctCount / totalQuestions) * 100);
        const rows = [
            { label: t.daily.stages.color, slice: results.slice(0, 5) },
            { label: t.daily.stages.coordinate, slice: results.slice(5, 10) },
            { label: t.daily.stages.piece_move, slice: results.slice(10, 15) },
            { label: t.daily.stages.mate_in_1, slice: results.slice(15, 20) },
        ];

        return (
            <div className="glass-panel p-6 sm:p-8 rounded-3xl shadow-2xl max-w-lg w-full text-center relative overflow-hidden animate-pop-in mx-auto">
                <div className="absolute inset-0 bg-gradient-to-b from-amber-500/10 via-transparent to-transparent pointer-events-none" />
                <div className="relative z-10">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-aqua/15 border border-aqua/30 text-aqua text-xs font-mono font-bold mb-4">
                        <CalendarCheck className="w-3.5 h-3.5" />
                        <span>#{daily.dateKey}</span>
                    </div>

                    <div className="w-16 h-16 rounded-2xl bg-amber-500/15 border border-amber-400/35 flex items-center justify-center mx-auto mb-3">
                        <Trophy className="w-9 h-9 text-amber-400" />
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-black text-white">{t.daily.resultTitle}</h2>

                    <div className="grid grid-cols-3 gap-2.5 my-5">
                        <div className="bg-black/40 border border-white/[0.07] rounded-xl p-3">
                            <div className="text-2xl font-mono font-black text-aqua">{score}</div>
                            <div className="text-[10px] uppercase font-bold text-slate-400">{t.game.score}</div>
                        </div>
                        <div className="bg-black/40 border border-white/[0.07] rounded-xl p-3">
                            <div className="text-2xl font-mono font-black text-emerald-400">
                                {correctCount}/{totalQuestions}
                            </div>
                            <div className="text-[10px] uppercase font-bold text-slate-400">{t.gameOver.correct}</div>
                        </div>
                        <div className="bg-black/40 border border-white/[0.07] rounded-xl p-3">
                            <div className="text-2xl font-mono font-black text-white">{accuracy}%</div>
                            <div className="text-[10px] uppercase font-bold text-slate-400">{t.gameOver.accuracy}</div>
                        </div>
                    </div>

                    {/* Wordle-Style Emoji Grid Preview */}
                    <div className="bg-black/45 border border-white/10 rounded-2xl p-4 mb-6 space-y-2.5">
                        {rows.map((row) => (
                            <div key={row.label} className="flex items-center justify-between gap-3">
                                <span className="text-xs font-semibold text-slate-400 text-left truncate">
                                    {row.label}
                                </span>
                                <div className="flex items-center gap-1.5">
                                    {row.slice.map((r, i) => (
                                        <span
                                            key={i}
                                            className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold ${
                                                r === 'correct'
                                                    ? 'bg-emerald-500 text-black shadow-sm shadow-emerald-500/40'
                                                    : 'bg-rose-500/80 text-white'
                                            }`}
                                        >
                                            {r === 'correct' ? '✓' : '✕'}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                        <button
                            onClick={handleCopyShare}
                            className="flex-1 bg-aqua hover:bg-aqua-light text-black py-3.5 px-4 rounded-xl font-extrabold flex items-center justify-center gap-2 transition-all shadow-lg shadow-aqua/25 active:scale-95 text-sm"
                        >
                            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                            {copied ? t.daily.copiedBtn : t.daily.shareBtn}
                        </button>
                        <button
                            onClick={onQuit}
                            className="sm:w-40 bg-white/5 hover:bg-white/10 text-slate-200 py-3.5 px-4 rounded-xl font-bold border border-white/10 flex items-center justify-center gap-2 transition-all text-sm"
                        >
                            <Home className="w-4 h-4" />
                            {t.gameOver.menuBtn}
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const getTargetText = () => {
        if (!currentQ) return '—';
        if (currentQ.kind === 'mate_in_1') return 'MAT #1';
        if (currentQ.kind === 'piece_move') return currentQ.data.notation;
        return `${currentQ.data.file}${currentQ.data.rank}`;
    };

    return (
        <div className="flex flex-col items-center w-full max-w-xl mx-auto animate-pop-in">
            <div className="glass-panel rounded-3xl shadow-2xl w-full relative overflow-hidden flex flex-col items-center mb-4">
                <div className="p-4 sm:p-6 w-full flex flex-col items-center">
                    {/* Top Row: Daily Badge & Progress */}
                    <div className="w-full flex items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-[11px] font-bold">
                            <CalendarCheck className="w-3.5 h-3.5" />
                            {t.daily.badge} • {daily.dateKey}
                        </span>
                        <span className="text-xs font-mono font-bold text-aqua">
                            {t.daily.stages[currentQ.kind]}
                        </span>
                    </div>

                    {/* 20-Tile Wordle Progress Strip */}
                    <div className="w-full grid grid-cols-20 gap-1 mb-5" style={{ gridTemplateColumns: 'repeat(20, minmax(0, 1fr))' }}>
                        {Array.from({ length: totalQuestions }).map((_, i) => {
                            const res = results[i];
                            const isCurrent = i === currentIndex;
                            return (
                                <div
                                    key={i}
                                    className={`h-2 rounded-sm transition-all ${
                                        res === 'correct'
                                            ? 'bg-emerald-400'
                                            : res === 'wrong'
                                            ? 'bg-rose-500'
                                            : isCurrent
                                            ? 'bg-amber-400 animate-pulse'
                                            : 'bg-white/10'
                                    }`}
                                />
                            );
                        })}
                    </div>

                    {/* HUD */}
                    <div className="w-full grid grid-cols-3 items-center mb-5 pb-4 border-b border-white/[0.08]">
                        <div className="flex flex-col items-start">
                            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                                {t.game.score}
                            </span>
                            <span className="text-2xl sm:text-3xl font-mono font-extrabold text-aqua">{score}</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                                {t.game.target}
                            </span>
                            <span
                                className={`font-mono font-black ${
                                    currentQ.kind === 'mate_in_1' ? 'text-xl sm:text-2xl text-amber-400' : 'text-3xl sm:text-4xl'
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
                        <div className="flex flex-col items-end">
                            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                                {t.daily.questionLabel}
                            </span>
                            <span className="text-2xl sm:text-3xl font-mono font-extrabold text-white">
                                {currentIndex + 1}
                                <span className="text-sm text-slate-500">/{totalQuestions}</span>
                            </span>
                        </div>
                    </div>

                    {streak >= 3 && (
                        <div className="mb-3 inline-flex items-center gap-1.5 bg-amber-500/15 border border-amber-500/40 text-amber-400 text-xs font-extrabold px-3 py-1 rounded-full">
                            <Flame className="w-3.5 h-3.5 fill-amber-400" />
                            {streak}x {t.game.streak}
                        </div>
                    )}

                    {/* Question Renderer */}
                    {currentQ.kind === 'color' && (
                        <div className="w-full py-2">
                            <p className="text-slate-400 text-sm text-center mb-5">{t.game.questionColor}</p>
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    onClick={() => handleColorGuess('black')}
                                    className="h-32 rounded-2xl font-extrabold text-xl bg-[#131b19] hover:bg-[#1a2623] border-2 border-white/15 hover:border-aqua/60 text-slate-200 flex flex-col items-center justify-center gap-3 active:scale-95 transition-all"
                                >
                                    <div className="w-8 h-8 bg-[#070b0a] rounded-lg border-2 border-slate-600" />
                                    {t.game.buttons.black}
                                </button>
                                <button
                                    onClick={() => handleColorGuess('white')}
                                    className="h-32 rounded-2xl font-extrabold text-xl bg-slate-100 hover:bg-white border-2 border-slate-300 hover:border-aqua text-slate-900 flex flex-col items-center justify-center gap-3 active:scale-95 transition-all"
                                >
                                    <div className="w-8 h-8 bg-white rounded-lg border-2 border-slate-300" />
                                    {t.game.buttons.white}
                                </button>
                            </div>
                        </div>
                    )}

                    {currentQ.kind === 'coordinate' && (
                        <div className="flex flex-col items-center gap-3">
                            <ChessBoard
                                mode="coordinate"
                                orientation={orientation}
                                currentSquare={currentQ.data}
                                feedback={feedback}
                                onSquareClick={handleBoardClick}
                                boardTheme={boardTheme}
                            />
                        </div>
                    )}

                    {currentQ.kind === 'piece_move' && (
                        <PieceMoveGame
                            currentPuzzle={currentQ.data}
                            feedback={feedback}
                            onSquareClick={handleBoardClick}
                            orientation={orientation}
                            boardTheme={boardTheme}
                        />
                    )}

                    {currentQ.kind === 'mate_in_1' && (
                        <MateInOneGame
                            key={`${currentQ.data.id}-${currentIndex}`}
                            puzzle={currentQ.data}
                            feedback={feedback}
                            onMateResult={handleMateResult}
                            orientation={orientation}
                            boardTheme={boardTheme}
                            lang={lang}
                            t={t}
                        />
                    )}

                    {currentQ.kind !== 'color' && (
                        <button
                            onClick={() => setOrientation((o) => (o === 'white' ? 'black' : 'white'))}
                            className="mt-3 flex items-center gap-2 text-slate-300 hover:text-aqua text-xs font-semibold py-1.5 px-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                        >
                            <ArrowUpDown className="w-3.5 h-3.5" />
                            {t.game.buttons.flip}
                        </button>
                    )}
                </div>

                {feedback === 'correct' && (
                    <div className="absolute inset-0 ring-2 ring-inset ring-emerald-400/60 bg-emerald-500/[0.06] pointer-events-none z-20 rounded-3xl" />
                )}
                {feedback === 'wrong' && (
                    <div className="absolute inset-0 ring-2 ring-inset ring-rose-500/60 bg-rose-500/[0.06] pointer-events-none z-20 rounded-3xl" />
                )}
            </div>

            <button
                onClick={onQuit}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-500/25 text-xs font-bold uppercase tracking-wider transition-all"
            >
                <XCircle className="w-4 h-4" />
                {t.game.controls.quit}
            </button>
        </div>
    );
}
