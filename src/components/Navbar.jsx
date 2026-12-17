import React, { useState, useRef, useEffect } from 'react';
import { Globe, Volume2, VolumeX, Palette, Flame, Check } from 'lucide-react';
import { BOARD_THEME_LIST } from '../utils/boardThemes';

export default function Navbar({
    lang,
    onToggleLang,
    soundEnabled,
    onToggleSound,
    boardTheme,
    onChangeBoardTheme,
    dailyStreak,
    playerProfile,
    gameState,
    onGoHome,
    t,
}) {
    const [themeMenuOpen, setThemeMenuOpen] = useState(false);
    const themeMenuRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (themeMenuRef.current && !themeMenuRef.current.contains(e.target)) {
                setThemeMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <header className="sticky top-0 z-40 w-full border-b border-white/[0.07] bg-[#070b0a]/85 backdrop-blur-xl">
            <nav
                aria-label="Primary Navigation"
                className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3"
            >
                {/* Brand */}
                <button
                    onClick={onGoHome}
                    className="flex items-center gap-2.5 group text-left focus:outline-none"
                    aria-label="Chess Warmup Home"
                >
                    <img
                        src="/chesswarmup-logo.png"
                        alt="Chess Warmup"
                        className="w-8 h-8 rounded-lg object-contain bg-white/5 p-1 border border-white/10 group-hover:border-aqua/50 transition-colors"
                    />
                    <div className="flex flex-col leading-none">
                        <span className="font-extrabold tracking-tight text-base sm:text-lg text-white">
                            CHESS<span className="text-aqua">WARMUP</span>
                        </span>
                        <span className="text-[10px] text-slate-400 tracking-widest uppercase hidden sm:block">
                            Vision &amp; Tactics
                        </span>
                    </div>
                </button>

                {/* Center Section Links (Only in menu) */}
                {gameState === 'menu' && (
                    <div className="hidden md:flex items-center gap-1 text-sm font-semibold text-slate-400">
                        <a href="#training" className="px-3 py-1.5 rounded-lg hover:text-white hover:bg-white/5 transition-colors">
                            {t.nav.training}
                        </a>
                        <a href="#openings" className="px-3 py-1.5 rounded-lg hover:text-white hover:bg-white/5 transition-colors">
                            {t.nav.openings}
                        </a>
                        <a href="#pieces" className="px-3 py-1.5 rounded-lg hover:text-white hover:bg-white/5 transition-colors">
                            {t.nav.pieces}
                        </a>
                        <a href="#news" className="px-3 py-1.5 rounded-lg hover:text-white hover:bg-white/5 transition-colors">
                            {t.nav.news}
                        </a>
                        <a href="#faq" className="px-3 py-1.5 rounded-lg hover:text-white hover:bg-white/5 transition-colors">
                            {t.nav.faq}
                        </a>
                    </div>
                )}

                {/* Right Controls */}
                <div className="flex items-center gap-2">
                    {/* ELO & Title Pill */}
                    {playerProfile && (
                        <div
                            title={`${playerProfile.currentTitle.name[lang]} • ${playerProfile.elo} ELO`}
                            className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-mono font-extrabold ${playerProfile.currentTitle.bg} ${playerProfile.currentTitle.color}`}
                        >
                            <span>{playerProfile.currentTitle.code}</span>
                            <span className="text-white">{playerProfile.elo}</span>
                        </div>
                    )}

                    {/* Daily Streak Pill */}
                    {dailyStreak?.count > 0 && (
                        <div
                            title={`${t.nav.dailyStreak}: ${dailyStreak.count}`}
                            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-400 text-xs font-bold"
                        >
                            <Flame className="w-3.5 h-3.5 fill-amber-400" />
                            <span>{dailyStreak.count}</span>
                        </div>
                    )}

                    {/* Board Theme Dropdown */}
                    <div className="relative" ref={themeMenuRef}>
                        <button
                            onClick={() => setThemeMenuOpen((o) => !o)}
                            title={t.nav.boardTheme}
                            aria-label={t.nav.boardTheme}
                            className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/10 border border-white/10 text-slate-300 hover:text-aqua transition-colors"
                        >
                            <Palette className="w-4 h-4" />
                        </button>

                        {themeMenuOpen && (
                            <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-[#0d1412] border border-white/10 shadow-2xl p-2 z-50 animate-pop-in">
                                <div className="px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    {t.nav.boardTheme}
                                </div>
                                {BOARD_THEME_LIST.map((theme) => {
                                    const active = boardTheme === theme.id;
                                    return (
                                        <button
                                            key={theme.id}
                                            onClick={() => {
                                                onChangeBoardTheme(theme.id);
                                                setThemeMenuOpen(false);
                                            }}
                                            className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                                                active
                                                    ? 'bg-aqua/15 text-aqua'
                                                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                                            }`}
                                        >
                                            <span className="flex items-center gap-2.5">
                                                <span className="grid grid-cols-2 w-5 h-5 rounded overflow-hidden border border-white/20 shrink-0">
                                                    <span style={{ backgroundColor: theme.light }} />
                                                    <span style={{ backgroundColor: theme.dark }} />
                                                    <span style={{ backgroundColor: theme.dark }} />
                                                    <span style={{ backgroundColor: theme.light }} />
                                                </span>
                                                {theme.name[lang]}
                                            </span>
                                            {active && <Check className="w-3.5 h-3.5" />}
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Sound Toggle */}
                    <button
                        onClick={onToggleSound}
                        title={soundEnabled ? t.nav.soundOn : t.nav.soundOff}
                        aria-label={soundEnabled ? t.nav.soundOn : t.nav.soundOff}
                        className={`p-2 rounded-lg border transition-colors ${
                            soundEnabled
                                ? 'bg-white/[0.04] hover:bg-white/10 border-white/10 text-slate-300 hover:text-aqua'
                                : 'bg-white/[0.02] border-white/5 text-slate-500 hover:text-slate-300'
                        }`}
                    >
                        {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                    </button>

                    {/* Language Toggle */}
                    <button
                        onClick={onToggleLang}
                        aria-label="Switch Language"
                        className="px-3 py-2 rounded-lg bg-white/[0.04] hover:bg-aqua hover:text-black border border-white/10 hover:border-aqua transition-all flex items-center gap-1.5 text-xs font-bold text-slate-200"
                    >
                        <Globe className="w-3.5 h-3.5" />
                        <span>{lang === 'tr' ? 'EN' : 'TR'}</span>
                    </button>
                </div>
            </nav>
        </header>
    );
}
