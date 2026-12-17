import React, { useRef, useState } from 'react';
import {
    EyeOff,
    Grid3X3,
    MousePointer2,
    Castle,
    Swords,
    Compass,
    ShieldAlert,
    CalendarCheck,
    Download,
    Clock,
    Trophy,
    ChevronRight,
    CheckCircle2,
    Infinity as InfinityIcon,
} from 'lucide-react';
import HistoryDashboard from './HistoryDashboard';
import PlayerProfileCard from './PlayerProfileCard';
import OpeningExplorer from './OpeningExplorer';
import PieceGuide from './PieceGuide';
import LatestNews from './LatestNews';
import FaqSection from './FaqSection';
import { getTodayKey } from '../utils/dailyChallenge';

const DURATIONS = [
    { value: 30, label: '30s' },
    { value: 60, label: '60s' },
    { value: 120, label: '120s' },
    { value: 0, label: 'zen' },
];

export default function MenuScreen({
    onStartGame,
    onStartDaily,
    todayDailyResult,
    playerProfile,
    history,
    highScores,
    dailyStreak,
    duration,
    onChangeDuration,
    onClearHistory,
    boardTheme,
    t,
    lang,
}) {
    const statsRef = useRef(null);
    const [downloading, setDownloading] = useState(false);

    // Code-split html2canvas: only loaded when user actually clicks Download Report
    const handleDownloadReport = async () => {
        if (!statsRef.current || downloading) return;
        setDownloading(true);
        try {
            const { default: html2canvas } = await import('html2canvas');
            const canvas = await html2canvas(statsRef.current, {
                backgroundColor: '#070b0a',
                scale: 2,
                logging: false,
                useCORS: true,
            });
            const image = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            const date = new Date().toISOString().split('T')[0];
            link.href = image;
            link.download = `ChessWarmup-Report-${date}.png`;
            link.click();
        } catch (err) {
            console.error('Report download failed:', err);
        } finally {
            setDownloading(false);
        }
    };

    const modes = [
        {
            id: 'color',
            title: t.menu.modes.color.title,
            desc: t.menu.modes.color.desc,
            tag: t.menu.modes.color.tag,
            Icon: Grid3X3,
        },
        {
            id: 'coordinate',
            title: t.menu.modes.coordinate.title,
            desc: t.menu.modes.coordinate.desc,
            tag: t.menu.modes.coordinate.tag,
            Icon: MousePointer2,
        },
        {
            id: 'piece_move',
            title: t.menu.modes.piece_move.title,
            desc: t.menu.modes.piece_move.desc,
            tag: t.menu.modes.piece_move.tag,
            Icon: Castle,
        },
        {
            id: 'blind_coordinate',
            title: t.menu.modes.blind.title,
            desc: t.menu.modes.blind.desc,
            tag: t.menu.modes.blind.tag,
            Icon: EyeOff,
        },
        {
            id: 'mate_in_1',
            title: t.menu.modes.mate_in_1.title,
            desc: t.menu.modes.mate_in_1.desc,
            tag: t.menu.modes.mate_in_1.tag,
            Icon: Swords,
            featured: true,
        },
        {
            id: 'knight_path',
            title: t.menu.modes.knight_path.title,
            desc: t.menu.modes.knight_path.desc,
            tag: t.menu.modes.knight_path.tag,
            Icon: Compass,
            featured: true,
        },
        {
            id: 'hanging_piece',
            title: t.menu.modes.hanging_piece.title,
            desc: t.menu.modes.hanging_piece.desc,
            tag: t.menu.modes.hanging_piece.tag,
            Icon: ShieldAlert,
            featured: true,
        },
    ];

    const todayKey = getTodayKey();

    return (
        <div className="flex flex-col gap-16 w-full max-w-6xl mx-auto">
            {/* DAILY CHALLENGE FEATURED BANNER */}
            <section className="glass-panel rounded-3xl p-5 sm:p-7 border border-amber-400/25 relative overflow-hidden">
                <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                    <div className="space-y-2 max-w-xl">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs font-extrabold uppercase tracking-wider">
                                <CalendarCheck className="w-3.5 h-3.5" />
                                {t.daily.badge} • {todayKey}
                            </span>
                            {todayDailyResult && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-bold">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    {t.daily.completedBadge} ({todayDailyResult.correct}/20 • {todayDailyResult.score} pts)
                                </span>
                            )}
                        </div>
                        <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                            {t.daily.title}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                            {t.daily.desc}
                        </p>
                    </div>

                    <button
                        onClick={onStartDaily}
                        className="w-full md:w-auto shrink-0 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-aqua text-black font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-aqua/20 hover:brightness-110 active:scale-95 transition-all"
                    >
                        <CalendarCheck className="w-4 h-4" />
                        <span>{todayDailyResult ? t.daily.replayBtn : t.daily.startBtn}</span>
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </section>

            {/* TRAINING SECTION */}
            <section id="training" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
                {/* LEFT COLUMN: MODE SELECTION (7 cols) */}
                <div className="lg:col-span-7 glass-panel p-5 sm:p-7 rounded-3xl shadow-2xl relative overflow-hidden">
                    <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-aqua/10 blur-3xl pointer-events-none" />

                    <div className="relative z-10">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                                {t.menu.title}
                            </h2>

                            {/* Time Control Selector */}
                            <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-white/10 self-start sm:self-auto">
                                <Clock className="w-3.5 h-3.5 text-slate-400 ml-2 mr-1 hidden sm:block" />
                                {DURATIONS.map((d) => {
                                    const active = duration === d.value;
                                    return (
                                        <button
                                            key={d.value}
                                            onClick={() => onChangeDuration(d.value)}
                                            className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1 ${
                                                active
                                                    ? 'bg-aqua text-black shadow'
                                                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                                            }`}
                                        >
                                            {d.value === 0 ? (
                                                <>
                                                    <InfinityIcon className="w-3.5 h-3.5" />
                                                    <span>{t.menu.zenMode}</span>
                                                </>
                                            ) : (
                                                d.label
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="space-y-3">
                            {modes.map((m) => {
                                const best = highScores?.[m.id];
                                return (
                                    <button
                                        key={m.id}
                                        onClick={() => onStartGame(m.id)}
                                        className={`w-full text-left p-4 rounded-2xl flex items-center justify-between gap-4 transition-all duration-200 group/btn border relative overflow-hidden active:scale-[0.99] ${
                                            m.featured
                                                ? 'bg-gradient-to-r from-aqua/[0.12] via-[#0d1614] to-[#0d1614] border-aqua/40 hover:border-aqua hover:shadow-[0_0_25px_rgba(0,210,168,0.18)]'
                                                : 'bg-black/35 border-white/[0.08] hover:border-aqua/50 hover:bg-black/55'
                                        }`}
                                    >
                                        <div className="flex items-center gap-4 min-w-0">
                                            <div
                                                className={`p-3 rounded-xl shrink-0 transition-transform duration-200 group-hover/btn:scale-105 ${
                                                    m.featured
                                                        ? 'bg-aqua text-black shadow-lg shadow-aqua/20'
                                                        : 'bg-white/[0.06] text-aqua border border-white/10 group-hover/btn:bg-aqua/15'
                                                }`}
                                            >
                                                <m.Icon className="w-5 h-5" />
                                            </div>
                                            <div className="min-w-0">
                                                <div className="flex items-center gap-2 flex-wrap">
                                                    <span className="font-extrabold text-base sm:text-lg text-white group-hover/btn:text-aqua transition-colors">
                                                        {m.title}
                                                    </span>
                                                    <span
                                                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                                            m.featured
                                                                ? 'bg-amber-400/15 text-amber-300 border border-amber-400/30'
                                                                : 'bg-white/[0.06] text-slate-400'
                                                        }`}
                                                    >
                                                        {m.tag}
                                                    </span>
                                                </div>
                                                <p className="text-xs sm:text-sm text-slate-400 truncate mt-0.5">
                                                    {m.desc}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 shrink-0">
                                            {best > 0 && (
                                                <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs font-mono font-bold text-amber-400">
                                                    <Trophy className="w-3 h-3" />
                                                    <span>{best}</span>
                                                </div>
                                            )}
                                            <ChevronRight className="w-5 h-5 text-slate-500 group-hover/btn:text-aqua group-hover/btn:translate-x-0.5 transition-all" />
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN: ELO PROFILE, STATS, HISTORY & HEATMAP (5 cols) */}
                <div className="lg:col-span-5 flex flex-col gap-5">
                    {playerProfile && (
                        <PlayerProfileCard profile={playerProfile} t={t} lang={lang} />
                    )}

                    <div ref={statsRef}>
                        <HistoryDashboard
                            history={history}
                            dailyStreak={dailyStreak}
                            onClearHistory={onClearHistory}
                            t={t}
                            lang={lang}
                        />
                    </div>

                    <button
                        onClick={handleDownloadReport}
                        disabled={downloading}
                        className="w-full py-3.5 px-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:bg-aqua/10 hover:border-aqua/40 transition-all group flex items-center justify-center gap-2.5 active:scale-[0.99] disabled:opacity-60"
                    >
                        <Download className="w-4 h-4 text-aqua group-hover:scale-110 transition-transform" />
                        <span className="font-bold text-slate-300 group-hover:text-white transition-colors text-xs sm:text-sm uppercase tracking-wider">
                            {downloading ? '...' : t.downloadReport}
                        </span>
                    </button>
                </div>
            </section>

            {/* OPENING EXPLORER */}
            <section id="openings" className="scroll-mt-24">
                <OpeningExplorer lang={lang} boardTheme={boardTheme} />
            </section>

            {/* PIECE GUIDE */}
            <section id="pieces" className="scroll-mt-24">
                <PieceGuide lang={lang} />
            </section>

            {/* LATEST NEWS */}
            <section id="news" className="scroll-mt-24">
                <LatestNews lang={lang} />
            </section>

            {/* FAQ (SEO + Educational Value) */}
            <section id="faq" className="scroll-mt-24">
                <FaqSection t={t} />
            </section>
        </div>
    );
}
