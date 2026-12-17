import React from 'react';
import ChessBoard from './ChessBoard';

export default function PieceMoveGame({
    currentPuzzle,
    feedback,
    onSquareClick,
    orientation,
    boardTheme,
}) {
    const pieces = {};
    const highlightSquares = [];

    if (currentPuzzle && currentPuzzle.start) {
        const startId = `${currentPuzzle.start.file}${currentPuzzle.start.rank}`;
        pieces[startId] = { type: currentPuzzle.piece, color: 'white' };
        highlightSquares.push(startId);
    }

    return (
        <div className="flex flex-col items-center gap-4 relative w-full">
            <ChessBoard
                mode="piece_move"
                orientation={orientation}
                currentSquare={currentPuzzle?.target}
                feedback={feedback}
                onSquareClick={onSquareClick}
                pieces={pieces}
                boardTheme={boardTheme}
                highlightSquares={highlightSquares}
            />
        </div>
    );
}
