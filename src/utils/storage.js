const STORAGE_KEYS = {
    HISTORY: 'cw_history_v2',
    HIGH_SCORES: 'cw_high_scores_v2',
    PREFS: 'cw_prefs_v2',
    STREAK: 'cw_daily_streak_v2',
    DAILY: 'cw_daily_history_v1',
};

const safeParse = (raw, fallback) => {
    try {
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
};

export function loadHistory() {
    if (typeof window === 'undefined') return [];
    return safeParse(localStorage.getItem(STORAGE_KEYS.HISTORY), []);
}

export function saveHistory(history) {
    try {
        localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history.slice(0, 20)));
    } catch {
        // Storage full or disabled
    }
}

export function loadHighScores() {
    if (typeof window === 'undefined') return {};
    return safeParse(localStorage.getItem(STORAGE_KEYS.HIGH_SCORES), {});
}

export function saveHighScores(scores) {
    try {
        localStorage.setItem(STORAGE_KEYS.HIGH_SCORES, JSON.stringify(scores));
    } catch {
        // Ignore
    }
}

export function loadPrefs() {
    if (typeof window === 'undefined') {
        return { lang: 'tr', boardTheme: 'aqua', soundEnabled: true, duration: 60 };
    }
    return {
        lang: 'tr',
        boardTheme: 'aqua',
        soundEnabled: true,
        duration: 60,
        ...safeParse(localStorage.getItem(STORAGE_KEYS.PREFS), {}),
    };
}

export function savePrefs(prefs) {
    try {
        localStorage.setItem(STORAGE_KEYS.PREFS, JSON.stringify(prefs));
    } catch {
        // Ignore
    }
}

export function loadDailyStreak() {
    if (typeof window === 'undefined') return { count: 0, lastDate: null };
    return safeParse(localStorage.getItem(STORAGE_KEYS.STREAK), { count: 0, lastDate: null });
}

export function recordDailyPractice() {
    const today = new Date().toISOString().split('T')[0];
    const current = loadDailyStreak();

    if (current.lastDate === today) {
        return current;
    }

    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    const yesterday = yesterdayDate.toISOString().split('T')[0];

    const nextCount = current.lastDate === yesterday ? current.count + 1 : 1;
    const updated = { count: nextCount, lastDate: today };

    try {
        localStorage.setItem(STORAGE_KEYS.STREAK, JSON.stringify(updated));
    } catch {
        // Ignore
    }
    return updated;
}

export function loadDailyHistory() {
    if (typeof window === 'undefined') return {};
    return safeParse(localStorage.getItem(STORAGE_KEYS.DAILY), {});
}

export function saveDailyResult(dateKey, record) {
    const current = loadDailyHistory();
    const updated = { ...current, [dateKey]: record };
    try {
        localStorage.setItem(STORAGE_KEYS.DAILY, JSON.stringify(updated));
    } catch {
        // Ignore
    }
    return updated;
}
