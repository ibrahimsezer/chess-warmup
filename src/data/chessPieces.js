export const chessPieces = [
    {
        id: 'king',
        notation: 'K',
        value: '∞',
        name: { tr: 'Şah', en: 'King' },
        description: {
            tr: 'Her yöne (yatay, dikey, çapraz) sadece bir kare hareket edebilir. Oyunun en önemli taşıdır.',
            en: 'Moves exactly one square horizontally, vertically, or diagonally. The most important piece on the board.',
        },
        image: '/chess-pieces/king.webp',
    },
    {
        id: 'queen',
        notation: 'Q',
        value: '9',
        name: { tr: 'Vezir', en: 'Queen' },
        description: {
            tr: 'Her yöne (yatay, dikey, çapraz) istediği kadar kare hareket edebilir. Tahtanın en güçlü taşıdır.',
            en: 'Moves any number of squares horizontally, vertically, or diagonally. The most powerful attacking piece.',
        },
        image: '/chess-pieces/queen.webp',
    },
    {
        id: 'rook',
        notation: 'R',
        value: '5',
        name: { tr: 'Kale', en: 'Rook' },
        description: {
            tr: 'Yatay veya dikey olarak istediği kadar kare hareket edebilir. Açık dikeylerde çok etkilidir.',
            en: 'Moves any number of squares horizontally or vertically. Dominates open files and the 7th rank.',
        },
        image: '/chess-pieces/rook.webp',
    },
    {
        id: 'bishop',
        notation: 'B',
        value: '3',
        name: { tr: 'Fil', en: 'Bishop' },
        description: {
            tr: 'Sadece çapraz yönde istediği kadar kare hareket edebilir. Çift fil açık konumlarda büyük avantaj sağlar.',
            en: 'Moves any number of squares diagonally. The bishop pair is a formidable weapon in open positions.',
        },
        image: '/chess-pieces/bishop.webp',
    },
    {
        id: 'knight',
        notation: 'N',
        value: '3',
        name: { tr: 'At', en: 'Knight' },
        description: {
            tr: 'L şeklinde hareket eder (iki kare ileri, bir kare yana). Taşların üzerinden atlayabilen tek taştır.',
            en: "Moves in an 'L' shape (two squares then one perpendicular). The only piece able to jump over others.",
        },
        image: '/chess-pieces/knight.webp',
    },
    {
        id: 'pawn',
        notation: 'P',
        value: '1',
        name: { tr: 'Piyon', en: 'Pawn' },
        description: {
            tr: 'İleri doğru bir kare (ilk hamlede iki) gider, çapraz önündeki taşı alır. Son yatayda terfi eder.',
            en: 'Moves forward one square (two on its first move) and captures diagonally. Promotes upon reaching the last rank.',
        },
        image: '/chess-pieces/pawn.webp',
    },
];
