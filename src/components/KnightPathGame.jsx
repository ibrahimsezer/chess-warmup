import React, { useState, useMemo } from 'react';
import { Compass } from 'lucide-react';
import ChessBoard from './ChessBoard';
import { getKnightJumps } from '../utils/chessLogic';
import { playSound } from '../utils/sound';

export default function KnightPathGame({
    puzzle,
    feedback,
    onPathComplete,
    orientation,
    boardTheme,
    soundEnabled,
    t,
}) {
    const [knightPos, setKnightPos] = useState(puzzle.start);
    const [movesUsed, setMovesUsed] = useState(0);
    const [visitedSquares, setVisitedSquares] = useState([`${puzzle.start.file}${puzzle.start.rank}`]);

    const currentSquareId = `${knightPos.file}${knightPos.rank}`;
    const targetSquareId = `${puzzle.target.file}${puzzle.target.rank}`;

    const legalTargets = useMemo(() => {
        if (feedback) return [];
        return getKnightJumps(knightPos.fileIdx, knightPos.rank);
    }, [knightPos, feedback]);

    const pieces = useMemo(
        () => ({
            [currentSquareId]: { type: 'N', color: 'white' },
        }),
        [currentSquareId]
    );

    const handleSquareClick = (fileIdx, rank, squareId) => {
        if (feedback) return;
        if (!legalTargets.includes(squareId)) return;

        playSound('move', soundEnabled);

        const nextMoves = movesUsed + 1;
        const nextPos = { file: squareId[0], rank, fileIdx };
        setKnightPos(nextPos);
        setMovesUsed(nextMoves);
        setVisitedSquares((prev) => [...prev, squareId]);

        if (squareId === targetSquareId) {
            // Reached target! Check if within optimal moves
            onPathComplete(nextMoves <= puzzle.optimalMoves, puzzle.target);
        } else if (nextMoves >= puzzle.optimalMoves) {
            // Used all allowed optimal moves without reaching target
            onPathComplete(false, puzzle.target);
        }
    };

    const promptText = t.game.knightPrompt
        .replace('{moves}', puzzle.optimalMoves)
        .replace('{target}', targetSquareId);

    return (
        <div className="flex flex-col items-center gap-3 w-full">
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300">
                    <Compass className="w-3.5 h-3.5" />
                    {promptText}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 font-mono text-slate-200">
                    {t.game.knightMovesLeft}: {movesUsed} / {puzzle.optimalMoves}
                </span>
            </div>

            <ChessBoard
                mode="knight_path"
                orientation={orientation}
                currentSquare={puzzle.target}
                feedback={feedback}
                onSquareClick={handleSquareClick}
                pieces={pieces}
                boardTheme={boardTheme}
                selectedSquare={currentSquareId}
                legalTargets={legalTargets}
                highlightSquares={visitedSquares}
                targetRingSquare={targetSquareId}
            />
        </div>
    );
}
