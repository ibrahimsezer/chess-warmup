import React, { useMemo } from 'react';
import { History, BarChart2, Flame, Target, Layers, Trash2 } from 'lucide-react';
import ChessBoard from './ChessBoard';
import { getModeName, FILES, RANKS } from '../utils/chessLogic';

export default function HistoryDashboard({ history, dailyStreak, onClearHistory, t, lang }) {
    const heatmapData = useMemo(() => {
        const map = {};
        FILES.forEach((f) => {
            RANKS.forEach((r) => {
                map[`${f}${r}`] = { correct: 0, wrong: 0 };
            });
        });

        if (!history || history.length === 0) return map;

        history.forEach((session) => {
            (session.log || []).forEach((entry) => {
                if (map[entry.square]) {
                    if (entry.result === 'correct') map[entry.square].correct++;
                    else map[entry.square].wrong++;
                }
            });
        });
        return map;
    }, [history]);

    const summaryStats = useMemo(() => {
        const totalSessions = history.length;
        const totalCorrect = history.reduce((sum, h) => sum + (h.correct || 0), 0);
        const totalWrong = history.reduce((sum, h) => sum + (h.wrong || 0), 0);
        const totalAttempts = totalCorrect + totalWrong;
        const avgAccuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
        return { totalSessions, avgAccuracy };
    }, [history]);

    const recentSessions = history.slice(0, 5);

    return (
        <div className="flex flex-col gap-5 w-full">
            {/* KPI Summary Strip */}
            <div className="grid grid-cols-3 gap-3">
                <div className="glass-panel rounded-2xl p-3.5 text-center">
                    <Layers className="w-4 h-4 text-aqua mx-auto mb-1" />
                    <div className="text-xl font-mono font-extrabold text-white">{summaryStats.totalSessions}</div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {t.menu.stats.sessions}
                    </div>
                </div>
                <div className="glass-panel rounded-2xl p-3.5 text-center">
                    <Target className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                    <div className="text-xl font-mono font-extrabold text-emerald-400">
                        {summaryStats.totalSessions > 0 ? `${summaryStats.avgAccuracy}%` : '—'}
                    </div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {t.menu.stats.accuracy}
                    </div>
                </div>
                <div className="glass-panel rounded-2xl p-3.5 text-center">
                    <Flame className="w-4 h-4 text-amber-400 mx-auto mb-1" />
                    <div className="text-xl font-mono font-extrabold text-amber-400">
                        {dailyStreak?.count || 0}
                    </div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {t.menu.stats.bestStreak}
                    </div>
                </div>
            </div>

            {/* RECENT SESSIONS */}
            <div className="glass-panel p-5 sm:p-6 rounded-3xl shadow-xl w-full relative overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-extrabold flex items-center gap-2 text-white">
                        <History className="w-5 h-5 text-aqua" />
                        {t.menu.history}
                    </h3>
                    {history.length > 0 && onClearHistory && (
                        <button
                            onClick={onClearHistory}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-rose-400 transition-colors"
                            title={t.menu.clearHistory}
                        >
                            <Trash2 className="w-3.5 h-3.5" />
                            {t.menu.clearHistory}
                        </button>
                    )}
                </div>

                <div className="overflow-hidden rounded-xl border border-white/[0.06]">
                    <table className="w-full text-xs sm:text-sm text-left text-slate-300">
                        <thead className="text-[11px] uppercase bg-black/40 text-slate-400 font-bold tracking-wider">
                            <tr>
                                <th className="px-3.5 py-2.5">{t.menu.table.mode}</th>
                                <th className="px-2.5 py-2.5 text-center">{t.menu.table.score}</th>
                                <th className="px-2.5 py-2.5 text-center">{t.menu.table.acc}</th>
                                <th className="px-2.5 py-2.5 text-center text-emerald-400">✔</th>
                                <th className="px-2.5 py-2.5 text-center text-rose-400">✘</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentSessions.length > 0 ? (
                                recentSessions.map((h) => {
                                    const tot = (h.correct || 0) + (h.wrong || 0);
                                    const acc = tot > 0 ? Math.round((h.correct / tot) * 100) : 0;
                                    return (
                                        <tr
                                            key={h.id}
                                            className="border-t border-white/[0.05] hover:bg-white/[0.03] transition-colors"
                                        >
                                            <td className="px-3.5 py-2.5 font-semibold text-white truncate max-w-[130px]">
                                                {getModeName(h.mode, lang)}
                                            </td>
                                            <td className="px-2.5 py-2.5 text-center font-mono font-bold text-aqua">
                                                {h.score}
                                            </td>
                                            <td className="px-2.5 py-2.5 text-center font-mono text-slate-300">
                                                {acc}%
                                            </td>
                                            <td className="px-2.5 py-2.5 text-center text-emerald-400 font-mono font-bold">
                                                {h.correct}
                                            </td>
                                            <td className="px-2.5 py-2.5 text-center text-rose-400 font-mono font-bold">
                                                {h.wrong}
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan="5" className="px-4 py-7 text-center text-slate-500 text-xs">
                                        {lang === 'tr'
                                            ? 'İlk antrenmanını tamamladığında sonuçların burada görünecek.'
                                            : 'Complete your first warmup to track your progress here.'}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* PERFORMANCE HEATMAP */}
            <div className="glass-panel p-5 sm:p-6 rounded-3xl shadow-xl w-full flex flex-col items-center">
                <div className="w-full flex items-center justify-between mb-1">
                    <h3 className="text-lg font-extrabold flex items-center gap-2 text-white">
                        <BarChart2 className="w-5 h-5 text-aqua" />
                        {t.menu.heatmap}
                    </h3>
                </div>
                <p className="text-[11px] text-slate-400 w-full mb-4">{t.menu.heatmapHint}</p>

                <div className="flex flex-col items-center w-full">
                    <ChessBoard isHeatmapMode={true} heatmapData={heatmapData} />
                    <div className="flex flex-wrap justify-center gap-4 mt-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                        <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 bg-rose-500 rounded-sm" />
                            {t.menu.legend.error}
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 bg-[#1d2b27] border border-white/15 rounded-sm" />
                            {t.menu.legend.neutral}
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 bg-emerald-400 rounded-sm" />
                            {t.menu.legend.success}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
