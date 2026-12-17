// Deterministic PRNG (Mulberry32) seeded by YYYY-MM-DD for Daily Warmup Challenge
import { FILES, PIECES } from './chessLogic';
import { MATE_IN_ONE_PUZZLES } from '../data/matePuzzles';

export function getTodayKey() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function hashString(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return h >>> 0;
}

function createSeededRng(seedStr) {
    let a = hashString(seedStr);
    return function next() {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function seededSquare(rng) {
    const fileIdx = Math.floor(rng() * 8);
    const rank = Math.floor(rng() * 8) + 1;
    return { file: FILES[fileIdx], rank, fileIdx };
}

function getValidPieceMoves(piece, fileIdx, rank) {
    const moves = [];
    const valid = (f, r) => f >= 0 && f < 8 && r >= 1 && r <= 8;
    if (piece === 'N') {
        [
            [1, 2], [1, -2], [-1, 2], [-1, -2],
            [2, 1], [2, -1], [-2, 1], [-2, -1],
        ].forEach(([df, dr]) => {
            if (valid(fileIdx + df, rank + dr)) {
                moves.push({ fileIdx: fileIdx + df, rank: rank + dr, file: FILES[fileIdx + df] });
            }
        });
        return moves;
    }

    const dirs =
        piece === 'R'
            ? [[0, 1], [0, -1], [1, 0], [-1, 0]]
            : piece === 'B'
            ? [[1, 1], [1, -1], [-1, 1], [-1, -1]]
            : [[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]];

    const sliding = piece !== 'K';
    dirs.forEach(([df, dr]) => {
        let f = fileIdx + df;
        let r = rank + dr;
        while (valid(f, r)) {
            moves.push({ fileIdx: f, rank: r, file: FILES[f] });
            if (!sliding) break;
            f += df;
            r += dr;
        }
    });
    return moves;
}

// Generates a fixed 20-question Daily Challenge:
// 5 Color Memory + 5 Coordinate Finder + 5 Piece Move + 5 Mate-in-1 = 20 items
export function generateDailyChallenge(dateKey = getTodayKey()) {
    const rng = createSeededRng(`chess-warmup-daily-${dateKey}`);
    const questions = [];

    // 1..5: Color Memory
    for (let i = 0; i < 5; i++) {
        questions.push({
            index: questions.length,
            kind: 'color',
            data: seededSquare(rng),
        });
    }

    // 6..10: Coordinate Finder
    for (let i = 0; i < 5; i++) {
        questions.push({
            index: questions.length,
            kind: 'coordinate',
            data: seededSquare(rng),
        });
    }

    // 11..15: Piece Move
    for (let i = 0; i < 5; i++) {
        const pieceObj = PIECES[Math.floor(rng() * PIECES.length)];
        const start = seededSquare(rng);
        const validMoves = getValidPieceMoves(pieceObj.type, start.fileIdx, start.rank);
        const target = validMoves[Math.floor(rng() * validMoves.length)];
        questions.push({
            index: questions.length,
            kind: 'piece_move',
            data: {
                piece: pieceObj.type,
                start,
                target,
                notation: `${pieceObj.type}${target.file}${target.rank}`,
            },
        });
    }

    // 16..20: 5 distinct Mate-in-1 puzzles
    const pool = [...MATE_IN_ONE_PUZZLES];
    for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    for (let i = 0; i < 5; i++) {
        questions.push({
            index: questions.length,
            kind: 'mate_in_1',
            data: pool[i],
        });
    }

    return {
        dateKey,
        questions,
    };
}

export function buildDailyShareText(dateKey, results, score, lang = 'tr') {
    const correct = results.filter((r) => r === 'correct').length;
    const total = results.length;

    // 4 rows of 5 emojis (Color, Coord, Moves, Mate-1)
    const rows = [];
    for (let i = 0; i < total; i += 5) {
        rows.push(
            results
                .slice(i, i + 5)
                .map((r) => (r === 'correct' ? '🟩' : '🟥'))
                .join('')
        );
    }

    const header =
        lang === 'tr'
            ? `♟️ Chess Warmup Günlük #${dateKey}\n🏆 ${correct}/${total} Doğru • ${score} Puan`
            : `♟️ Chess Warmup Daily #${dateKey}\n🏆 ${correct}/${total} Correct • ${score} Pts`;

    return `${header}\n\n${rows.join('\n')}\n\nhttps://chesswarmup.netlify.app/`;
}
