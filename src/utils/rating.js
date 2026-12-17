// ELO Rating, Chess Titles & Achievement Badges Engine

export const TITLES = [
    { id: 'novice', minElo: 0, code: 'NOV', name: { tr: 'Acemi', en: 'Novice' }, color: 'text-slate-300', bg: 'bg-slate-500/15 border-slate-400/30' },
    { id: 'club', minElo: 1000, code: 'CLUB', name: { tr: 'Kulüp Oyuncusu', en: 'Club Player' }, color: 'text-emerald-300', bg: 'bg-emerald-500/15 border-emerald-400/30' },
    { id: 'cm', minElo: 1300, code: 'CM', name: { tr: 'Aday Usta (CM)', en: 'Candidate Master' }, color: 'text-cyan-300', bg: 'bg-cyan-500/15 border-cyan-400/30' },
    { id: 'fm', minElo: 1600, code: 'FM', name: { tr: 'FIDE Ustası (FM)', en: 'FIDE Master' }, color: 'text-aqua', bg: 'bg-aqua/15 border-aqua/40' },
    { id: 'im', minElo: 1900, code: 'IM', name: { tr: 'Uluslararası Usta (IM)', en: 'International Master' }, color: 'text-amber-300', bg: 'bg-amber-500/15 border-amber-400/40' },
    { id: 'gm', minElo: 2200, code: 'GM', name: { tr: 'Büyükusta (GM)', en: 'Grandmaster' }, color: 'text-yellow-300', bg: 'bg-yellow-500/20 border-yellow-400/50' },
];

export const BADGE_DEFINITIONS = [
    {
        id: 'first_warmup',
        icon: 'Sparkles',
        name: { tr: 'İlk Isınma', en: 'First Warmup' },
        desc: { tr: 'İlk antrenman oturumunu tamamla', en: 'Complete your first warmup session' },
    },
    {
        id: 'sharpshooter',
        icon: 'Target',
        name: { tr: 'Keskin Nişancı', en: 'Sharpshooter' },
        desc: { tr: 'Bir oturumda en az 10 soruda %90+ isabet yakala', en: 'Score 90%+ accuracy in a 10+ move session' },
    },
    {
        id: 'streak_master',
        icon: 'Flame',
        name: { tr: 'Seri Ustası', en: 'Streak Master' },
        desc: { tr: 'Tek oturumda 10+ doğru serisi yap', en: 'Reach a 10+ correct streak in one session' },
    },
    {
        id: 'mate_hunter',
        icon: 'Swords',
        name: { tr: 'Mat Avcısı', en: 'Mate Hunter' },
        desc: { tr: 'Tek Hamlede Mat modunda 100+ puan al', en: 'Score 100+ points in Mate in 1' },
    },
    {
        id: 'knight_rider',
        icon: 'Compass',
        name: { tr: 'At Cambazı', en: 'Knight Rider' },
        desc: { tr: 'Atın Turu modunda 75+ puan al', en: 'Score 75+ points in Knight Path' },
    },
    {
        id: 'blunder_hunter',
        icon: 'ShieldAlert',
        name: { tr: 'Blunder Avcısı', en: 'Blunder Hunter' },
        desc: { tr: 'Boştaki Taş modunda 100+ puan al', en: 'Score 100+ points in Hanging Piece' },
    },
    {
        id: 'ghost_vision',
        icon: 'EyeOff',
        name: { tr: 'Körleme Vizyon', en: 'Blindfold Vision' },
        desc: { tr: 'Hayalet Modda 120+ puan al', en: 'Score 120+ points in Ghost Mode' },
    },
    {
        id: 'daily_hero',
        icon: 'CalendarCheck',
        name: { tr: 'Günlük Kahraman', en: 'Daily Hero' },
        desc: { tr: 'Bir Günlük Meydan Okumayı tamamla', en: 'Complete a Daily Warmup Challenge' },
    },
];

export function computePlayerProfile(history = [], highScores = {}, dailyHistory = {}) {
    const totalSessions = history.length;
    const totalCorrect = history.reduce((sum, s) => sum + (s.correct || 0), 0);
    const totalWrong = history.reduce((sum, s) => sum + (s.wrong || 0), 0);
    const totalAttempts = totalCorrect + totalWrong;
    const overallAccuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

    const totalScore = history.reduce((sum, s) => sum + (s.score || 0), 0);
    const bestHighScoreSum = Object.values(highScores || {}).reduce((sum, v) => sum + (v || 0), 0);
    const dailyCount = Object.keys(dailyHistory || {}).length;

    // ELO calculation: Base 800 + skill from high scores + consistency from sessions/accuracy + daily bonus
    const scoreSkill = Math.min(850, Math.round(bestHighScoreSum * 0.65));
    const experienceBonus = Math.min(400, Math.round(Math.sqrt(totalScore) * 6));
    const accuracyBonus = totalAttempts >= 10 ? Math.round(Math.max(0, overallAccuracy - 50) * 3.5) : 0;
    const dailyBonus = Math.min(200, dailyCount * 35);

    const elo = Math.min(2600, 800 + scoreSkill + experienceBonus + accuracyBonus + dailyBonus);

    // Current title & next title progress
    let currentTitle = TITLES[0];
    let nextTitle = TITLES[1];

    for (let i = 0; i < TITLES.length; i++) {
        if (elo >= TITLES[i].minElo) {
            currentTitle = TITLES[i];
            nextTitle = TITLES[i + 1] || null;
        }
    }

    const progressPct = nextTitle
        ? Math.min(100, Math.max(0, Math.round(((elo - currentTitle.minElo) / (nextTitle.minElo - currentTitle.minElo)) * 100)))
        : 100;

    // Evaluate unlocked badges
    const unlockedIds = new Set();

    if (totalSessions >= 1) unlockedIds.add('first_warmup');

    if (
        history.some((s) => {
            const tot = (s.correct || 0) + (s.wrong || 0);
            return tot >= 10 && s.correct / tot >= 0.9;
        })
    ) {
        unlockedIds.add('sharpshooter');
    }

    if (history.some((s) => (s.bestStreak || 0) >= 10)) {
        unlockedIds.add('streak_master');
    }

    if ((highScores.mate_in_1 || 0) >= 100) unlockedIds.add('mate_hunter');
    if ((highScores.knight_path || 0) >= 75) unlockedIds.add('knight_rider');
    if ((highScores.hanging_piece || 0) >= 100) unlockedIds.add('blunder_hunter');
    if ((highScores.blind_coordinate || 0) >= 120) unlockedIds.add('ghost_vision');
    if (dailyCount >= 1) unlockedIds.add('daily_hero');

    const badges = BADGE_DEFINITIONS.map((b) => ({
        ...b,
        unlocked: unlockedIds.has(b.id),
    }));

    return {
        elo,
        currentTitle,
        nextTitle,
        progressPct,
        badges,
        unlockedCount: unlockedIds.size,
        totalBadges: BADGE_DEFINITIONS.length,
        overallAccuracy,
    };
}
