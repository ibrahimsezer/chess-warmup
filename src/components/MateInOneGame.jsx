import React, { useState, useMemo } from 'react';
import { Chess } from 'chess.js';
import ChessBoard from './ChessBoard';
import { fenToPiecesMap } from '../utils/chessLogic';

export default function MateInOneGame({
    puzzle,
    feedback,
    onMateResult,
    orientation,
    boardTheme,
    lang,
    t,
}) {
    const [selectedSquare, setSelectedSquare] = useState(null);
    const [displayFen, setDisplayFen] = useState(puzzle?.fen || null);
    const [lastMoveSquares, setLastMoveSquares] = useState([]);

    const chess = useMemo(() => {
        if (!displayFen) return null;
        try {
            return new Chess(displayFen);
        } catch {
            return null;
        }
    }, [displayFen]);

    const pieces = useMemo(() => (chess ? fenToPiecesMap(chess) : {}), [chess]);

    const legalTargets = useMemo(() => {
        if (!chess || !selectedSquare || feedback) return [];
        const moves = chess.moves({ square: selectedSquare, verbose: true });
        return moves.map((m) => m.to);
    }, [chess, selectedSquare, feedback]);

    if (!puzzle || !chess) return null;

    const handleSquareClick = (fileIdx, rank, squareId) => {
        if (feedback) return;

        const clickedPiece = chess.get(squareId);

        // If user clicked one of their own pieces, select it
        if (clickedPiece && clickedPiece.color === puzzle.turn) {
            setSelectedSquare(selectedSquare === squareId ? null : squareId);
            return;
        }

        // If a piece is selected and user clicked a legal destination
        if (selectedSquare && legalTargets.includes(squareId)) {
            const testGame = new Chess(puzzle.fen);
            const move = testGame.move({
                from: selectedSquare,
                to: squareId,
                promotion: 'q',
            });

            if (!move) return;

            setDisplayFen(testGame.fen());
            setLastMoveSquares([selectedSquare, squareId]);
            setSelectedSquare(null);

            const isMate = testGame.isCheckmate();
            onMateResult(isMate, { file: squareId[0], rank: parseInt(squareId[1], 10), fileIdx });
        } else {
            setSelectedSquare(null);
        }
    };

    const effectiveOrientation = orientation || (puzzle.turn === 'w' ? 'white' : 'black');

    return (
        <div className="flex flex-col items-center gap-3 w-full">
            {/* Turn & Theme Banner */}
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
                <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${
                        puzzle.turn === 'w'
                            ? 'bg-white/10 border-white/20 text-white'
                            : 'bg-slate-900 border-white/15 text-slate-200'
                    }`}
                >
                    <span
                        className={`w-2.5 h-2.5 rounded-full border ${
                            puzzle.turn === 'w' ? 'bg-white border-slate-400' : 'bg-slate-950 border-slate-400'
                        }`}
                    />
                    {puzzle.turn === 'w' ? t.game.whiteToMove : t.game.blackToMove}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-aqua/10 border border-aqua/30 text-aqua">
                    {puzzle.theme[lang] || puzzle.theme.en}
                </span>
            </div>

            <ChessBoard
                mode="mate_in_1"
                orientation={effectiveOrientation}
                feedback={feedback}
                onSquareClick={handleSquareClick}
                pieces={pieces}
                boardTheme={boardTheme}
                selectedSquare={selectedSquare}
                legalTargets={legalTargets}
                highlightSquares={lastMoveSquares}
            />

            <p className="text-[11px] text-slate-400 text-center">{t.game.mateHint}</p>
        </div>
    );
}
