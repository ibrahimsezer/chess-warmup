import { translations } from './translations';
import { MATE_IN_ONE_PUZZLES } from '../data/matePuzzles';
import { HANGING_PIECE_PUZZLES } from '../data/hangingPuzzles';

export const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
export const RANKS = [1, 2, 3, 4, 5, 6, 7, 8];

export const getSquareColor = (fileIndex, rank) => {
    const fileNum = fileIndex + 1;
    return (fileNum + rank) % 2 !== 0 ? 'white' : 'black';
};

export const getRandomSquare = (previous = null) => {
    let fileIdx = Math.floor(Math.random() * 8);
    let rank = Math.floor(Math.random() * 8) + 1;

    // Avoid repeating the exact same square twice in a row
    if (previous && previous.fileIdx === fileIdx && previous.rank === rank) {
        fileIdx = (fileIdx + 1) % 8;
    }

    return { file: FILES[fileIdx], rank, fileIdx };
};

export const getModeName = (m, lang = 'tr') => {
    const t = translations[lang].menu.modes;
    switch (m) {
        case 'color': return t.color.title;
        case 'coordinate': return t.coordinate.title;
        case 'blind_coordinate': return t.blind.title;
        case 'piece_move': return t.piece_move.title;
        case 'mate_in_1': return t.mate_in_1.title;
        case 'knight_path': return t.knight_path.title;
        case 'hanging_piece': return t.hanging_piece.title;
        case 'daily': return translations[lang].daily.title;
        default: return m;
    }
};

// --- PIECE MOVEMENT LOGIC ---

export const PIECES = [
    { type: 'R', name: 'Rook' },
    { type: 'B', name: 'Bishop' },
    { type: 'N', name: 'Knight' },
    { type: 'K', name: 'King' },
    { type: 'Q', name: 'Queen' },
];

const isValidSquare = (f, r) => f >= 0 && f < 8 && r >= 1 && r <= 8;

const getValidMoves = (piece, currentFileIdx, currentRank) => {
    const moves = [];
    const directions = [];

    switch (piece) {
        case 'R':
            directions.push([0, 1], [0, -1], [1, 0], [-1, 0]);
            break;
        case 'B':
            directions.push([1, 1], [1, -1], [-1, 1], [-1, -1]);
            break;
        case 'Q':
        case 'K':
            directions.push([0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]);
            break;
        case 'N': {
            const knightMoves = [
                [1, 2], [1, -2], [-1, 2], [-1, -2],
                [2, 1], [2, -1], [-2, 1], [-2, -1],
            ];
            knightMoves.forEach(([df, dr]) => {
                const f = currentFileIdx + df;
                const r = currentRank + dr;
                if (isValidSquare(f, r)) moves.push({ fileIdx: f, rank: r, file: FILES[f] });
            });
            return moves;
        }
    }

    const isSliding = piece !== 'K';

    directions.forEach(([df, dr]) => {
        let f = currentFileIdx + df;
        let r = currentRank + dr;

        while (isValidSquare(f, r)) {
            moves.push({ fileIdx: f, rank: r, file: FILES[f] });
            if (!isSliding) break;
            f += df;
            r += dr;
        }
    });

    return moves;
};

export const generateMovePuzzle = () => {
    const pieceObj = PIECES[Math.floor(Math.random() * PIECES.length)];
    const piece = pieceObj.type;
    const start = getRandomSquare();
    const validMoves = getValidMoves(piece, start.fileIdx, start.rank);

    if (validMoves.length === 0) return generateMovePuzzle();

    const target = validMoves[Math.floor(Math.random() * validMoves.length)];

    return {
        piece,
        start,
        target,
        notation: `${piece}${target.file}${target.rank}`,
    };
};

export const getRandomMatePuzzle = (previousId = null) => {
    const pool = previousId
        ? MATE_IN_ONE_PUZZLES.filter((p) => p.id !== previousId)
        : MATE_IN_ONE_PUZZLES;
    return pool[Math.floor(Math.random() * pool.length)];
};

export const getRandomHangingPuzzle = (previousId = null) => {
    const pool = previousId
        ? HANGING_PIECE_PUZZLES.filter((p) => p.id !== previousId)
        : HANGING_PIECE_PUZZLES;
    return pool[Math.floor(Math.random() * pool.length)];
};

// --- KNIGHT PATH (BFS SHORTEST PATH) ---
const KNIGHT_DELTAS = [
    [1, 2], [1, -2], [-1, 2], [-1, -2],
    [2, 1], [2, -1], [-2, 1], [-2, -1],
];

export const getKnightJumps = (fileIdx, rank) => {
    const jumps = [];
    KNIGHT_DELTAS.forEach(([df, dr]) => {
        const f = fileIdx + df;
        const r = rank + dr;
        if (isValidSquare(f, r)) {
            jumps.push(`${FILES[f]}${r}`);
        }
    });
    return jumps;
};

export const getKnightShortestDistance = (start, target) => {
    const startKey = `${start.fileIdx},${start.rank}`;
    const targetKey = `${target.fileIdx},${target.rank}`;
    if (startKey === targetKey) return 0;

    const visited = new Set([startKey]);
    const queue = [[start.fileIdx, start.rank, 0]];

    while (queue.length > 0) {
        const [f, r, dist] = queue.shift();
        for (const [df, dr] of KNIGHT_DELTAS) {
            const nf = f + df;
            const nr = r + dr;
            if (!isValidSquare(nf, nr)) continue;
            const key = `${nf},${nr}`;
            if (key === targetKey) return dist + 1;
            if (!visited.has(key)) {
                visited.add(key);
                queue.push([nf, nr, dist + 1]);
            }
        }
    }
    return -1;
};

export const generateKnightPathPuzzle = () => {
    for (let attempt = 0; attempt < 60; attempt++) {
        const start = getRandomSquare();
        const target = getRandomSquare(start);
        const optimalMoves = getKnightShortestDistance(start, target);
        if (optimalMoves >= 2 && optimalMoves <= 4) {
            return {
                id: `kp-${start.file}${start.rank}-${target.file}${target.rank}-${Date.now()}`,
                start,
                target,
                optimalMoves,
            };
        }
    }
    return {
        id: `kp-fallback-${Date.now()}`,
        start: { file: 'a', rank: 1, fileIdx: 0 },
        target: { file: 'f', rank: 7, fileIdx: 5 },
        optimalMoves: 4,
    };
};

export const fenToPiecesMap = (chessInstance) => {
    const pieces = {};
    const board = chessInstance.board();
    board.forEach((row, rIdx) => {
        row.forEach((piece, cIdx) => {
            if (piece) {
                const file = FILES[cIdx];
                const rank = 8 - rIdx;
                pieces[`${file}${rank}`] = {
                    type: piece.type.toUpperCase(),
                    color: piece.color === 'w' ? 'white' : 'black',
                };
            }
        });
    });
    return pieces;
};
