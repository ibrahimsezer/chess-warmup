import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Sparkles } from 'lucide-react';
import {
    getRandomSquare,
    getSquareColor,
    generateMovePuzzle,
    getRandomMatePuzzle,
    generateKnightPathPuzzle,
    getRandomHangingPuzzle,
} from '../utils/chessLogic';
import { translations } from '../utils/translations';
import { playSound } from '../utils/sound';
import { computePlayerProfile } from '../utils/rating';
import { getTodayKey } from '../utils/dailyChallenge';
import {
    loadHistory,
    saveHistory,
    loadHighScores,
    saveHighScores,
    loadPrefs,
    savePrefs,
    loadDailyStreak,
    recordDailyPractice,
    loadDailyHistory,
    saveDailyResult,
} from '../utils/storage';

import Navbar from './Navbar';
import MenuScreen from './MenuScreen';
import GameScreen from './GameScreen';
import GameOverScreen from './GameOverScreen';
import DailyChallengeScreen from './DailyChallengeScreen';
import Footer from './Footer';

export default function ChessWarmup() {
    const initialPrefs = useRef(loadPrefs()).current;

    const [gameState, setGameState] = useState('menu');
    const [mode, setMode] = useState('color');
    const [duration, setDuration] = useState(initialPrefs.duration ?? 60);
    const [currentSquare, setCurrentSquare] = useState(null);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(60);
    const [feedback, setFeedback] = useState(null);
    const [streak, setStreak] = useState(0);
    const [bestStreakInSession, setBestStreakInSession] = useState(0);
    const [isNewRecord, setIsNewRecord] = useState(false);
    const [orientation, setOrientation] = useState('white');

    // Persisted Preferences
    const [lang, setLang] = useState(initialPrefs.lang || 'tr');
    const [boardTheme, setBoardTheme] = useState(initialPrefs.boardTheme || 'aqua');
    const [soundEnabled, setSoundEnabled] = useState(initialPrefs.soundEnabled ?? true);

    // Persisted Analytics
    const [history, setHistory] = useState(() => loadHistory());
    const [highScores, setHighScores] = useState(() => loadHighScores());
    const [dailyStreak, setDailyStreak] = useState(() => loadDailyStreak());
    const [dailyHistory, setDailyHistory] = useState(() => loadDailyHistory());
    const [currentSessionLog, setCurrentSessionLog] = useState([]);

    const playerProfile = useMemo(
        () => computePlayerProfile(history, highScores, dailyHistory),
        [history, highScores, dailyHistory]
    );
    const todayDailyResult = dailyHistory[getTodayKey()] || null;

    const t = translations[lang];

    const scoreRef = useRef(score);
    const logRef = useRef(currentSessionLog);
    const modeRef = useRef(mode);
    const highScoresRef = useRef(highScores);
    const soundRef = useRef(soundEnabled);
    const bestStreakRef = useRef(bestStreakInSession);
    const timerRef = useRef(null);
    const nextTurnTimerRef = useRef(null);

    useEffect(() => {
        scoreRef.current = score;
        logRef.current = currentSessionLog;
        modeRef.current = mode;
        highScoresRef.current = highScores;
        soundRef.current = soundEnabled;
        bestStreakRef.current = bestStreakInSession;
    }, [score, currentSessionLog, mode, highScores, soundEnabled, bestStreakInSession]);

    // Persist preferences & sync SEO tags dynamically with active language
    useEffect(() => {
        savePrefs({ lang, boardTheme, soundEnabled, duration });
        document.documentElement.lang = lang;
        document.title = translations[lang].seo.title;
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.setAttribute('content', translations[lang].seo.description);
        }
    }, [lang, boardTheme, soundEnabled, duration]);

    const generateNextChallenge = useCallback((targetMode, previous = null) => {
        if (targetMode === 'piece_move') return generateMovePuzzle();
        if (targetMode === 'mate_in_1') return getRandomMatePuzzle(previous?.id);
        if (targetMode === 'knight_path') return generateKnightPathPuzzle();
        if (targetMode === 'hanging_piece') return getRandomHangingPuzzle(previous?.id);
        return getRandomSquare(previous);
    }, []);

    const endGame = useCallback(() => {
        clearInterval(timerRef.current);
        clearTimeout(nextTurnTimerRef.current);

        const finalLog = logRef.current;
        const finalScore = scoreRef.current;
        const finalMode = modeRef.current;

        const correctCount = finalLog.filter((l) => l.result === 'correct').length;
        const wrongCount = finalLog.filter((l) => l.result === 'wrong').length;

        const prevBest = highScoresRef.current[finalMode] || 0;
        const beatRecord = finalScore > 0 && finalScore > prevBest;
        setIsNewRecord(beatRecord);

        if (beatRecord) {
            const nextScores = { ...highScoresRef.current, [finalMode]: finalScore };
            setHighScores(nextScores);
            saveHighScores(nextScores);
        }

        if (finalLog.length > 0) {
            const newActivity = {
                id: Date.now(),
                mode: finalMode,
                score: finalScore,
                correct: correctCount,
                wrong: wrongCount,
                bestStreak: bestStreakRef.current,
                log: [...finalLog],
                timestamp: new Date().toLocaleTimeString(lang === 'tr' ? 'tr-TR' : 'en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                }),
            };

            setHistory((prev) => {
                const updated = [newActivity, ...prev].slice(0, 20);
                saveHistory(updated);
                return updated;
            });

            const updatedStreak = recordDailyPractice();
            setDailyStreak(updatedStreak);
        }

        playSound('gameover', soundRef.current);
        setGameState('gameover');
    }, [lang]);

    // Countdown timer (skipped in Zen mode where duration === 0)
    useEffect(() => {
        if (gameState === 'playing' && duration > 0) {
            timerRef.current = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev <= 6 && prev > 1) {
                        playSound('tick', soundRef.current);
                    }
                    return Math.max(0, prev - 1);
                });
            }, 1000);
        }
        return () => clearInterval(timerRef.current);
    }, [gameState, mode, duration]);

    useEffect(() => {
        if (duration > 0 && timeLeft === 0 && gameState === 'playing') {
            endGame();
        }
    }, [timeLeft, gameState, duration, endGame]);

    const nextTurn = useCallback(
        (targetMode = modeRef.current, prevSquare = null) => {
            setFeedback(null);
            const next = generateNextChallenge(targetMode, prevSquare);
            setCurrentSquare(next);
            if ((targetMode === 'mate_in_1' || targetMode === 'hanging_piece') && next?.turn) {
                setOrientation(next.turn === 'w' ? 'white' : 'black');
            }
        },
        [generateNextChallenge]
    );

    const startGame = (selectedMode) => {
        clearInterval(timerRef.current);
        clearTimeout(nextTurnTimerRef.current);

        setMode(selectedMode);
        setScore(0);
        setStreak(0);
        setBestStreakInSession(0);
        setIsNewRecord(false);
        setTimeLeft(duration);
        setCurrentSessionLog([]);
        setFeedback(null);
        setGameState('playing');

        const firstChallenge = generateNextChallenge(selectedMode, null);
        setCurrentSquare(firstChallenge);
        if ((selectedMode === 'mate_in_1' || selectedMode === 'hanging_piece') && firstChallenge?.turn) {
            setOrientation(firstChallenge.turn === 'w' ? 'white' : 'black');
        } else {
            setOrientation('white');
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const startDailyChallenge = () => {
        clearInterval(timerRef.current);
        clearTimeout(nextTurnTimerRef.current);
        setGameState('daily');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDailyComplete = (record) => {
        const updatedDaily = saveDailyResult(record.dateKey, record);
        setDailyHistory(updatedDaily);
        const updatedStreak = recordDailyPractice();
        setDailyStreak(updatedStreak);

        const newActivity = {
            id: Date.now(),
            mode: 'daily',
            score: record.score,
            correct: record.correct,
            wrong: record.wrong,
            bestStreak: record.bestStreak || 0,
            log: [],
            timestamp: new Date().toLocaleTimeString(lang === 'tr' ? 'tr-TR' : 'en-US', {
                hour: '2-digit',
                minute: '2-digit',
            }),
        };
        setHistory((prev) => {
            const updated = [newActivity, ...prev].slice(0, 20);
            saveHistory(updated);
            return updated;
        });
    };

    const handleQuitGame = () => {
        clearInterval(timerRef.current);
        clearTimeout(nextTurnTimerRef.current);
        setGameState('menu');
    };

    const handleClearHistory = () => {
        setHistory([]);
        saveHistory([]);
    };

    const logAttempt = (result, overrideTarget = null) => {
        let target = overrideTarget || currentSquare;
        if (!target) return;

        if (!overrideTarget && mode === 'piece_move' && currentSquare?.target) {
            target = currentSquare.target;
        }

        if (!target.file || !target.rank) return;

        const squareId = `${target.file}${target.rank}`;
        setCurrentSessionLog((prev) => [
            ...prev,
            { square: squareId, result, fileIdx: target.fileIdx, rank: target.rank },
        ]);
    };

    const handleCorrect = (overrideTarget = null, isMate = false) => {
        logAttempt('correct', overrideTarget);
        setScore((s) => s + (isMate ? 25 : 10) + streak * 2);
        setStreak((prev) => {
            const next = prev + 1;
            setBestStreakInSession((best) => Math.max(best, next));
            return next;
        });
        setFeedback('correct');
        playSound(isMate ? 'mate' : 'correct', soundEnabled);

        const delay = mode === 'blind_coordinate' ? 850 : isMate ? 750 : 220;
        clearTimeout(nextTurnTimerRef.current);
        nextTurnTimerRef.current = setTimeout(() => nextTurn(mode, currentSquare), delay);
    };

    const handleWrong = (overrideTarget = null) => {
        logAttempt('wrong', overrideTarget);
        setStreak(0);
        setFeedback('wrong');
        playSound('wrong', soundEnabled);

        clearTimeout(nextTurnTimerRef.current);
        nextTurnTimerRef.current = setTimeout(() => nextTurn(mode, currentSquare), 750);
    };

    const handleColorGuess = (color) => {
        if (feedback || !currentSquare) return;
        const actualColor = getSquareColor(currentSquare.fileIdx, currentSquare.rank);
        if (color === actualColor) handleCorrect();
        else handleWrong();
    };

    const handleBoardClick = (fileIdx, rank) => {
        if (gameState !== 'playing' || feedback || !currentSquare) return;
        if (mode !== 'coordinate' && mode !== 'blind_coordinate' && mode !== 'piece_move') return;

        playSound('click', soundEnabled);

        let isCorrect = false;
        if (mode === 'piece_move') {
            if (currentSquare.target && fileIdx === currentSquare.target.fileIdx && rank === currentSquare.target.rank) {
                isCorrect = true;
            }
        } else if (fileIdx === currentSquare.fileIdx && rank === currentSquare.rank) {
            isCorrect = true;
        }

        if (isCorrect) handleCorrect();
        else handleWrong();
    };

    const handleMateResult = (isMate, targetSquareObj) => {
        if (isMate) handleCorrect(targetSquareObj, true);
        else handleWrong(targetSquareObj);
    };

    const handleKnightPathResult = (isSuccess, targetSquareObj) => {
        if (isSuccess) handleCorrect(targetSquareObj, true);
        else handleWrong(targetSquareObj);
    };

    const handleHangingResult = (isCorrect, targetSquareObj) => {
        if (isCorrect) handleCorrect(targetSquareObj, false);
        else handleWrong(targetSquareObj);
    };

    return (
        <div className="min-h-screen bg-surface chess-bg-pattern text-slate-100 font-sans flex flex-col selection:bg-aqua selection:text-black">
            <Navbar
                lang={lang}
                onToggleLang={() => setLang((prev) => (prev === 'tr' ? 'en' : 'tr'))}
                soundEnabled={soundEnabled}
                onToggleSound={() => setSoundEnabled((prev) => !prev)}
                boardTheme={boardTheme}
                onChangeBoardTheme={setBoardTheme}
                dailyStreak={dailyStreak}
                playerProfile={playerProfile}
                gameState={gameState}
                onGoHome={handleQuitGame}
                t={t}
            />

            <main className="flex-1 w-full px-4 sm:px-6 pt-8 pb-20">
                {/* Compact Hero Banner (Shown on Menu) */}
                {gameState === 'menu' && (
                    <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-12">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-aqua/10 border border-aqua/25 text-aqua text-xs font-bold tracking-wide mb-5">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>{t.header.badge}</span>
                        </div>
                        <div className="mb-3 flex items-center justify-center">
                            <img
                                src="/banner.png"
                                alt="Chess Warmup — Satranç Antrenmanı"
                                className="h-14 sm:h-24 md:h-28 w-auto object-contain drop-shadow-[0_10px_25px_rgba(0,210,168,0.18)]"
                            />
                        </div>
                        <h1 className="sr-only">{t.header.title} — {t.header.subtitle}</h1>
                        <p className="text-slate-300 text-sm sm:text-base font-semibold tracking-wide">
                            {t.header.subtitle}
                        </p>
                        <p className="text-slate-500 text-xs sm:text-sm mt-1.5 max-w-xl mx-auto">
                            {t.header.ctaHint}
                        </p>
                    </div>
                )}

                {gameState === 'menu' && (
                    <MenuScreen
                        onStartGame={startGame}
                        onStartDaily={startDailyChallenge}
                        todayDailyResult={todayDailyResult}
                        playerProfile={playerProfile}
                        history={history}
                        highScores={highScores}
                        dailyStreak={dailyStreak}
                        duration={duration}
                        onChangeDuration={setDuration}
                        onClearHistory={handleClearHistory}
                        boardTheme={boardTheme}
                        t={t}
                        lang={lang}
                    />
                )}

                {gameState === 'daily' && (
                    <DailyChallengeScreen
                        boardTheme={boardTheme}
                        soundEnabled={soundEnabled}
                        onComplete={handleDailyComplete}
                        onQuit={handleQuitGame}
                        lang={lang}
                        t={t}
                    />
                )}

                {gameState === 'playing' && (
                    <GameScreen
                        mode={mode}
                        score={score}
                        timeLeft={timeLeft}
                        totalDuration={duration}
                        currentSquare={currentSquare}
                        feedback={feedback}
                        streak={streak}
                        sessionLog={currentSessionLog}
                        onColorGuess={handleColorGuess}
                        onBoardClick={handleBoardClick}
                        onMateResult={handleMateResult}
                        onKnightPathResult={handleKnightPathResult}
                        onHangingResult={handleHangingResult}
                        orientation={orientation}
                        onToggleOrientation={() => setOrientation((p) => (p === 'white' ? 'black' : 'white'))}
                        onQuit={handleQuitGame}
                        onFinishZen={endGame}
                        onSwitchMode={startGame}
                        boardTheme={boardTheme}
                        soundEnabled={soundEnabled}
                        lang={lang}
                        t={t}
                    />
                )}

                {gameState === 'gameover' && (
                    <GameOverScreen
                        score={score}
                        mode={mode}
                        sessionLog={currentSessionLog}
                        bestStreak={bestStreakInSession}
                        isNewRecord={isNewRecord}
                        onMenu={() => setGameState('menu')}
                        onRestart={startGame}
                        t={t}
                        lang={lang}
                    />
                )}
            </main>

            <Footer t={t} lang={lang} onStartGame={startGame} />
        </div>
    );
}
