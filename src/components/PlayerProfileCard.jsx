import React from 'react';
import {
    Award,
    Sparkles,
    Target,
    Flame,
    Swords,
    Compass,
    ShieldAlert,
    EyeOff,
    CalendarCheck,
    Lock,
} from 'lucide-react';

const BADGE_ICON_MAP = {
    Sparkles,
    Target,
    Flame,
    Swords,
    Compass,
    ShieldAlert,
    EyeOff,
    CalendarCheck,
};

export default function PlayerProfileCard({ profile, t, lang }) {
    const { elo, currentTitle, nextTitle, progressPct, badges, unlockedCount, totalBadges } = profile;

    return (
        <div className="glass-panel p-5 sm:p-6 rounded-3xl shadow-xl w-full relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

            <div className="relative z-10">
                {/* Header & Title Badge */}
                <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-aqua" />
                        <h3 className="text-lg font-extrabold text-white">{t.profile.title}</h3>
                    </div>
                    <span
                        className={`px-2.5 py-1 rounded-lg border text-xs font-mono font-extrabold ${currentTitle.bg} ${currentTitle.color}`}
                    >
                        {currentTitle.code}
                    </span>
                </div>

                {/* ELO & Progress Bar */}
                <div className="bg-black/40 border border-white/[0.06] rounded-2xl p-4 mb-5">
                    <div className="flex items-baseline justify-between gap-2 mb-2">
                        <div>
                            <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400 block">
                                {t.profile.eloLabel}
                            </span>
                            <div className="flex items-baseline gap-2">
                                <span className="text-3xl font-mono font-black text-white">{elo}</span>
                                <span className={`text-xs font-extrabold ${currentTitle.color}`}>
                                    {currentTitle.name[lang] || currentTitle.name.en}
                                </span>
                            </div>
                        </div>

                        {nextTitle ? (
                            <div className="text-right">
                                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500 block">
                                    {t.profile.nextRank}
                                </span>
                                <span className="text-xs font-mono font-bold text-slate-300">
                                    {nextTitle.code} ({nextTitle.minElo})
                                </span>
                            </div>
                        ) : (
                            <span className="text-xs font-bold text-yellow-300">{t.profile.maxRank}</span>
                        )}
                    </div>

                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                        <div
                            style={{ width: `${progressPct}%` }}
                            className="h-full bg-gradient-to-r from-aqua-dark via-aqua to-amber-400 rounded-full transition-all duration-500"
                        />
                    </div>
                </div>

                {/* Badges Grid */}
                <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-300">
                        {t.profile.badgesTitle}
                    </span>
                    <span className="text-xs font-mono font-bold text-aqua">
                        {unlockedCount}/{totalBadges}
                    </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {badges.map((badge) => {
                        const IconComp = BADGE_ICON_MAP[badge.icon] || Award;
                        return (
                            <div
                                key={badge.id}
                                title={`${badge.name[lang]} — ${badge.desc[lang]}`}
                                className={`p-2.5 rounded-xl border text-center flex flex-col items-center justify-center gap-1.5 transition-all ${
                                    badge.unlocked
                                        ? 'bg-aqua/10 border-aqua/35 text-white shadow-sm shadow-aqua/10'
                                        : 'bg-black/30 border-white/[0.06] text-slate-500 opacity-60'
                                }`}
                            >
                                <div
                                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                                        badge.unlocked ? 'bg-aqua/20 text-aqua' : 'bg-white/5 text-slate-600'
                                    }`}
                                >
                                    {badge.unlocked ? (
                                        <IconComp className="w-4 h-4" />
                                    ) : (
                                        <Lock className="w-3.5 h-3.5" />
                                    )}
                                </div>
                                <span className="text-[10px] font-bold leading-tight line-clamp-2">
                                    {badge.name[lang]}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
