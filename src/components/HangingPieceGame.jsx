import React, { useMemo } from 'react';
import { Chess } from 'chess.js';
import { ShieldAlert } from 'lucide-react';
import ChessBoard from './ChessBoard';
import { fenToPiecesMap, FILES } from '../utils/chessLogic';

export default function HangingPieceGame({
    puzzle,
    feedback,
    onHangingResult,
    orientation,
    boardTheme,
    lang,
    t,
}) {
    const chess = useMemo(() => {
        if (!puzzle?.fen) return null;
        try {
            return new Chess(puzzle.fen);
        } catch {
            return null;
        }
    }, [puzzle]);

    const pieces = useMemo(() => (chess ? fenToPiecesMap(chess) : {}), [chess]);

    if (!puzzle || !chess) return null;

    const targetObj = {
        file: puzzle.targetSquare[0],
        rank: parseInt(puzzle.targetSquare[1], 10),
        fileIdx: FILES.indexOf(puzzle.targetSquare[0]),
    };

    const handleSquareClick = (fileIdx, rank, squareId) => {
        if (feedback) return;
        const isCorrect = squareId === puzzle.targetSquare;
        onHangingResult(isCorrect, targetObj);
    };

    return (
        <div className="flex flex-col items-center gap-3 w-full">
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
                <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${
                        puzzle.turn === 'w'
                            ? 'bg-white/10 border-white/20 text-white'
                            : 'bg-slate-900 border-white/15 text-slate-200'
                    }`}
                >
                    <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                    {puzzle.turn === 'w' ? t.game.hangingWhiteToMove : t.game.hangingBlackToMove}
                </span>
            </div>

            <ChessBoard
                mode="hanging_piece"
                orientation={orientation}
                currentSquare={targetObj}
                feedback={feedback}
                onSquareClick={handleSquareClick}
                pieces={pieces}
                boardTheme={boardTheme}
            />

            <p className="text-[11px] text-slate-400 text-center">
                {puzzle.hint?.[lang] || t.game.hangingHint}
            </p>
        </div>
    );
}
