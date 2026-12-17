import React, { useMemo } from 'react';
import { Trophy, RotateCcw, Home, Sparkles, Target, CheckCircle2, XCircle, Flame } from 'lucide-react';
import ChessBoard from './ChessBoard';
import { FILES, RANKS, getModeName } from '../utils/chessLogic';

export default function GameOverScreen({
    score,
    mode,
    sessionLog = [],
    bestStreak = 0,
    isNewRecord = false,
    onMenu,
    onRestart,
    t,
    lang,
}) {
    const correctCount = sessionLog.filter((l) => l.result === 'correct').length;
    const wrongCount = sessionLog.filter((l) => l.result === 'wrong').length;
    const total = correctCount + wrongCount;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    const sessionHeatmap = useMemo(() => {
        const map = {};
        FILES.forEach((f) => {
            RANKS.forEach((r) => {
                map[`${f}${r}`] = { correct: 0, wrong: 0 };
            });
        });
        sessionLog.forEach((entry) => {
            if (map[entry.square]) {
                if (entry.result === 'correct') map[entry.square].correct++;
                else map[entry.square].wrong++;
            }
        });
        return map;
    }, [sessionLog]);

    return (
        <div className="glass-panel p-6 sm:p-8 rounded-3xl shadow-2xl max-w-lg w-full text-center relative overflow-hidden animate-pop-in mx-auto">
            <div className="absolute inset-0 bg-gradient-to-b from-aqua/10 via-transparent to-transparent pointer-events-none" />

            <div className="relative z-10">
                {isNewRecord && (
                    <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-extrabold uppercase tracking-wider mb-4">
                        <Sparkles className="w-3.5 h-3.5" />
                        {t.gameOver.newRecord}
                    </div>
                )}

                <div className="w-16 h-16 rounded-2xl bg-aqua/10 border border-aqua/30 flex items-center justify-center mx-auto mb-4">
                    <Trophy className="w-9 h-9 text-aqua drop-shadow-[0_0_12px_rgba(0,210,168,0.5)]" />
                </div>

                <h2 className="text-3xl font-black text-white tracking-tight">{t.gameOver.title}</h2>
                <p className="text-xs font-bold uppercase tracking-widest text-aqua mt-1">
                    {getModeName(mode, lang)}
                </p>

                {/* Primary Score Card */}
                <div className="bg-black/40 rounded-2xl p-5 my-5 border border-white/[0.07]">
                    <div className="text-[11px] text-slate-400 uppercase tracking-widest font-bold mb-1">
                        {t.gameOver.totalScore}
                    </div>
                    <div className="text-5xl sm:text-6xl font-mono font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-aqua-light to-aqua">
                        {score}
                    </div>
                </div>

                {/* Breakdown Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6">
                    <div className="bg-white/[0.04] border border-white/[0.07] rounded-xl p-3">
                        <Target className="w-4 h-4 text-aqua mx-auto mb-1" />
                        <div className="text-lg font-mono font-extrabold text-white">{accuracy}%</div>
                        <div className="text-[10px] text-slate-400 uppercase font-bold">{t.gameOver.accuracy}</div>
                    </div>
                    <div className="bg-white/[0.04] border border-white/[0.07] rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                        <div className="text-lg font-mono font-extrabold text-emerald-400">{correctCount}</div>
                        <div className="text-[10px] text-slate-400 uppercase font-bold">{t.gameOver.correct}</div>
                    </div>
                    <div className="bg-white/[0.04] border border-white/[0.07] rounded-xl p-3">
                        <XCircle className="w-4 h-4 text-rose-400 mx-auto mb-1" />
                        <div className="text-lg font-mono font-extrabold text-rose-400">{wrongCount}</div>
                        <div className="text-[10px] text-slate-400 uppercase font-bold">{t.gameOver.wrong}</div>
                    </div>
                    <div className="bg-white/[0.04] border border-white/[0.07] rounded-xl p-3">
                        <Flame className="w-4 h-4 text-amber-400 mx-auto mb-1" />
                        <div className="text-lg font-mono font-extrabold text-amber-400">{bestStreak}</div>
                        <div className="text-[10px] text-slate-400 uppercase font-bold">{t.gameOver.bestStreak}</div>
                    </div>
                </div>

                {/* Mini Session Heatmap */}
                {total > 0 && (
                    <div className="mb-6 flex flex-col items-center">
                        <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2.5">
                            {t.gameOver.sessionHeatmap}
                        </span>
                        <div className="w-44">
                            <ChessBoard isHeatmapMode={true} heatmapData={sessionHeatmap} />
                        </div>
                    </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3">
                    <button
                        onClick={onMenu}
                        className="flex-1 bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white py-3.5 px-4 rounded-xl font-bold transition-all border border-white/10 flex items-center justify-center gap-2 text-sm"
                    >
                        <Home className="w-4 h-4" />
                        {t.gameOver.menuBtn}
                    </button>
                    <button
                        onClick={() => onRestart(mode)}
                        className="flex-1 bg-aqua hover:bg-aqua-light text-black py-3.5 px-4 rounded-xl font-extrabold flex items-center justify-center gap-2 transition-all shadow-lg shadow-aqua/25 active:scale-95 text-sm"
                    >
                        <RotateCcw className="w-4 h-4" />
                        {t.gameOver.replayBtn}
                    </button>
                </div>
            </div>
        </div>
    );
}
