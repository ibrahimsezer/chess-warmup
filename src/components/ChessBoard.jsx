import React from 'react';
import { FILES, getSquareColor } from '../utils/chessLogic';
import { BOARD_THEMES } from '../utils/boardThemes';
import ChessPieceSvg from './ChessPieceSvg';

export default function ChessBoard({
    mode,
    orientation = 'white',
    currentSquare,
    feedback,
    onSquareClick,
    isHeatmapMode = false,
    heatmapData = null,
    isResponsive = false,
    pieces = {},
    boardTheme = 'aqua',
    selectedSquare = null,
    legalTargets = [],
    highlightSquares = [],
    targetRingSquare = null,
}) {
    const renderRanks = orientation === 'white' ? [8, 7, 6, 5, 4, 3, 2, 1] : [1, 2, 3, 4, 5, 6, 7, 8];
    const renderFiles = orientation === 'white' ? FILES : [...FILES].reverse();
    const theme = BOARD_THEMES[boardTheme] || BOARD_THEMES.aqua;

    return (
        <div
            style={{ borderColor: isHeatmapMode ? 'rgba(255,255,255,0.12)' : theme.border }}
            className={`grid grid-cols-8 border-[4px] rounded-xl overflow-hidden select-none shadow-[0_20px_50px_rgba(0,0,0,0.6)] relative ${
                isHeatmapMode ? 'w-full max-w-[288px]' : isResponsive ? 'w-full' : ''
            }`}
        >
            {renderRanks.map((rank) =>
                renderFiles.map((file, colIndex) => {
                    const originalFileIdx = FILES.indexOf(file);
                    const squareId = `${file}${rank}`;
                    const isDark = getSquareColor(originalFileIdx, rank) === 'black';
                    const piece = pieces[squareId];

                    const isTarget =
                        !isHeatmapMode &&
                        currentSquare &&
                        currentSquare.fileIdx === originalFileIdx &&
                        currentSquare.rank === rank;

                    const isSelected = !isHeatmapMode && selectedSquare === squareId;
                    const isLegalTarget = !isHeatmapMode && legalTargets.includes(squareId);
                    const isHighlighted = !isHeatmapMode && highlightSquares.includes(squareId);
                    const isTargetRing = !isHeatmapMode && targetRingSquare === squareId;

                    let squareStyle = {
                        backgroundColor: isDark ? theme.dark : theme.light,
                    };

                    let overlay = null;
                    let tooltip = undefined;

                    if (isHeatmapMode) {
                        const data = heatmapData ? heatmapData[squareId] : { correct: 0, wrong: 0 };
                        const total = data.correct + data.wrong;
                        squareStyle = {
                            backgroundColor: isDark ? '#15201d' : '#1d2b27',
                        };

                        if (total > 0) {
                            const rate = Math.round((data.correct / total) * 100);
                            tooltip = `${squareId}: ${data.correct}✔ / ${data.wrong}✘ (${rate}%)`;
                            if (rate > 55) {
                                const alpha = Math.min(0.92, 0.35 + data.correct * 0.14);
                                overlay = (
                                    <div
                                        style={{ opacity: alpha }}
                                        className="absolute inset-0 bg-emerald-400"
                                    />
                                );
                            } else if (rate < 45) {
                                const alpha = Math.min(0.92, 0.35 + data.wrong * 0.14);
                                overlay = (
                                    <div
                                        style={{ opacity: alpha }}
                                        className="absolute inset-0 bg-rose-500"
                                    />
                                );
                            } else {
                                overlay = <div className="absolute inset-0 bg-amber-400/60" />;
                            }
                        } else {
                            tooltip = `${squareId}: —`;
                        }
                    } else {
                        if (isHighlighted) {
                            overlay = <div className="absolute inset-0 bg-amber-400/35 pointer-events-none" />;
                        }
                        if (isSelected) {
                            overlay = <div className="absolute inset-0 bg-aqua/45 ring-2 ring-inset ring-aqua pointer-events-none" />;
                        }
                        if (feedback === 'wrong' && isTarget) {
                            squareStyle = { backgroundColor: '#ef4444' };
                        }
                        if (feedback === 'correct' && isTarget) {
                            squareStyle = { backgroundColor: '#10b981' };
                        }
                    }

                    const isBlindMode = mode === 'blind_coordinate';
                    const isRankLabelVisible =
                        !isHeatmapMode &&
                        (!isBlindMode || (isBlindMode && feedback === 'correct' && rank === currentSquare?.rank));
                    const isFileLabelVisible =
                        !isHeatmapMode &&
                        (!isBlindMode || (isBlindMode && feedback === 'correct' && file === currentSquare?.file));

                    const labelColor = isDark ? theme.labelDark : theme.labelLight;

                    return (
                        <div
                            key={squareId}
                            title={tooltip}
                            style={squareStyle}
                            onClick={() => !isHeatmapMode && onSquareClick && onSquareClick(originalFileIdx, rank, squareId)}
                            className={`flex items-center justify-center relative transition-colors duration-150 ${
                                isHeatmapMode
                                    ? 'aspect-square border-[0.5px] border-black/30 hover:ring-1 hover:ring-aqua hover:z-10'
                                    : isResponsive
                                    ? 'w-full aspect-square cursor-default'
                                    : 'w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 cursor-pointer hover:brightness-110'
                            } ${feedback === 'wrong' && isTarget ? 'animate-pulse' : ''}`}
                        >
                            {overlay}

                            {/* Target Bullseye Ring (for Knight Path) */}
                            {isTargetRing && (
                                <div className="absolute inset-1 rounded-full border-[3px] border-amber-400 bg-amber-400/20 animate-pulse pointer-events-none z-10 flex items-center justify-center">
                                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.9)]" />
                                </div>
                            )}

                            {/* Legal Move Indicator (for Mate in 1 & Knight Path) */}
                            {isLegalTarget && !piece && (
                                <div className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-black/30 ring-2 ring-aqua/60 pointer-events-none z-10" />
                            )}
                            {isLegalTarget && piece && (
                                <div className="absolute inset-1 rounded-full border-[3px] border-aqua/80 pointer-events-none z-10" />
                            )}

                            {/* Piece SVG */}
                            {!isHeatmapMode && piece && (
                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 drop-shadow-[0_2px_3px_rgba(0,0,0,0.45)]">
                                    <ChessPieceSvg type={piece.type} color={piece.color} className="w-[84%] h-[84%]" />
                                </div>
                            )}

                            {/* Rank Label (1-8) */}
                            {!isHeatmapMode && colIndex === 0 && (
                                <span
                                    style={{ color: isBlindMode && isRankLabelVisible ? '#fbbf24' : labelColor }}
                                    className={`absolute font-mono font-bold pointer-events-none transition-all duration-300 ${
                                        isBlindMode && isRankLabelVisible
                                            ? 'top-1 left-1 text-sm md:text-base scale-125 z-20 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]'
                                            : 'top-0.5 left-1 text-[10px] sm:text-xs opacity-85'
                                    } ${!isRankLabelVisible ? 'opacity-0' : ''}`}
                                >
                                    {rank}
                                </span>
                            )}

                            {/* File Label (a-h) */}
                            {!isHeatmapMode &&
                                ((orientation === 'white' && rank === 1) || (orientation === 'black' && rank === 8)) && (
                                    <span
                                        style={{ color: isBlindMode && isFileLabelVisible ? '#fbbf24' : labelColor }}
                                        className={`absolute font-mono font-bold pointer-events-none transition-all duration-300 ${
                                            isBlindMode && isFileLabelVisible
                                                ? 'bottom-1 right-1 text-sm md:text-base scale-125 z-20 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]'
                                                : 'bottom-0.5 right-1 text-[10px] sm:text-xs opacity-85'
                                        } ${!isFileLabelVisible ? 'opacity-0' : ''}`}
                                    >
                                        {file}
                                    </span>
                                )}
                        </div>
                    );
                })
            )}
        </div>
    );
}
