import React, { useState } from 'react';
import { BookOpen, Sword, Shield, Crown, Compass, Flame, Castle, Layers } from 'lucide-react';
import OpeningSimulation from './OpeningSimulation';

const OPENINGS = [
    {
        id: 1,
        eco: 'C60',
        style: { tr: 'Klasik', en: 'Classical' },
        name: { tr: 'Ruy Lopez (İspanyol)', en: 'Ruy Lopez (Spanish)' },
        moves: '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6',
        icon: Sword,
        description: {
            en: 'One of the oldest and most respected openings in chess. White pressures the c6 knight defending e5, aiming for long-term central control and rich strategic battles.',
            tr: "Satrancın en eski ve en saygın açılışlarından biridir. Beyaz, e5 piyonunu savunan c6 atına baskı kurarak uzun vadeli merkez kontrolü ve zengin stratejik konumlar hedefler.",
        },
    },
    {
        id: 2,
        eco: 'B20',
        style: { tr: 'Agresif', en: 'Aggressive' },
        name: { tr: 'Sicilya Savunması', en: 'Sicilian Defense' },
        moves: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6',
        icon: Flame,
        description: {
            en: 'The sharpest and highest-scoring counter to 1.e4. Black fights for the center asymmetrically from the c-file, creating dynamic tactical imbalances.',
            tr: "1.e4'e karşı en keskin ve kazanma oranı en yüksek yanıttır. Siyah, c dikeyinden asimetrik bir merkez mücadelesi başlatarak dinamik ve taktik dengesizlikler yaratır.",
        },
    },
    {
        id: 3,
        eco: 'D06',
        style: { tr: 'Stratejik', en: 'Strategic' },
        name: { tr: 'Vezir Gambiti', en: "Queen's Gambit" },
        moves: '1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5',
        icon: Crown,
        description: {
            en: "White offers the c4 flank pawn to deflect Black's central d5 pawn and establish a commanding pawn center. A cornerstone of classical championship chess.",
            tr: "Beyaz, Siyah'ın merkezdeki d5 piyonunu saptırmak ve güçlü bir merkez kurmak için c4 piyonunu önerir. Dünya şampiyonluğu maçlarının vazgeçilmez klasiğidir.",
        },
    },
    {
        id: 4,
        eco: 'C50',
        style: { tr: 'Açık Oyun', en: 'Open Game' },
        name: { tr: 'İtalyan Açılışı', en: 'Italian Game' },
        moves: '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6',
        icon: Compass,
        description: {
            en: 'Fast development targeting the vulnerable f7 square while preparing rapid castling and a strong d4 central push. Ideal for beginners and Grandmasters alike.',
            tr: "Zayıf f7 karesini hedefleyen hızlı taş gelişimi, erken rok ve güçlü d4 merkez sürüşü sunar. Hem yeni başlayanlar hem büyükustalar için idealdir.",
        },
    },
    {
        id: 5,
        eco: 'C00',
        style: { tr: 'Sağlam', en: 'Solid' },
        name: { tr: 'Fransız Savunması', en: 'French Defense' },
        moves: '1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7',
        icon: Shield,
        description: {
            en: 'A resilient counterattacking defense where Black builds a solid pawn chain and immediately challenges White’s center with ...c5 and ...f6 breaks.',
            tr: "Siyahın sağlam bir piyon zinciri kurup ...c5 ve ...f6 kırışlarıyla Beyaz'ın merkezine karşı saldırı düzenlediği dirençli bir savunmadır.",
        },
    },
    {
        id: 6,
        eco: 'B10',
        style: { tr: 'Dayanıklı', en: 'Resilient' },
        name: { tr: 'Caro-Kann Savunması', en: 'Caro-Kann Defense' },
        moves: '1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Bf5',
        icon: Castle,
        description: {
            en: 'Known for its rock-solid pawn structure and strong endgame prospects. Unlike the French Defense, Black keeps the light-squared bishop free to develop actively.',
            tr: "Kaya gibi sağlam piyon yapısı ve güçlü oyunsonu şanslarıyla bilinir. Fransız Savunması'nın aksine Siyah beyaz kareli filini serbestçe geliştirebilir.",
        },
    },
    {
        id: 7,
        eco: 'E60',
        style: { tr: 'Hipermodern', en: 'Hypermodern' },
        name: { tr: 'Şah Hint Savunması', en: "King's Indian Defense" },
        moves: '1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6',
        icon: Layers,
        description: {
            en: 'A fearless hypermodern weapon where Black lets White build a broad pawn center, then launches fierce kingside attacks with ...e5 and ...f5.',
            tr: "Siyahın Beyaz'a geniş bir piyon merkezi kurma izni verip ardından ...e5 ve ...f5 ile şah kanadından şiddetli saldırılar başlattığı hipermodern bir silahtır.",
        },
    },
    {
        id: 8,
        eco: 'D00',
        style: { tr: 'Sistem', en: 'System' },
        name: { tr: 'Londra Sistemi', en: 'London System' },
        moves: '1. d4 d5 2. Bf4 Nf6 3. e3 c5 4. c3 Nc6',
        icon: BookOpen,
        description: {
            en: 'A reliable, easy-to-learn system for White featuring a solid d4-e3-c3 pawn pyramid and active dark-squared bishop on f4 against almost any Black setup.',
            tr: "Siyah'ın hemen her kurulumuna karşı oynanabilen, sağlam d4-e3-c3 piyon piramidi ve aktif f4 fili ile bilinen güvenilir ve pratik bir Beyaz sistemidir.",
        },
    },
];

export default function OpeningExplorer({ lang = 'tr', boardTheme = 'aqua' }) {
    const [selectedId, setSelectedId] = useState(OPENINGS[0].id);
    const activeOpening = OPENINGS.find((o) => o.id === selectedId) || OPENINGS[0];

    return (
        <div className="glass-panel p-5 sm:p-7 rounded-3xl shadow-2xl w-full">
            {/* Section Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
                <div>
                    <div className="inline-flex items-center gap-2 text-aqua text-xs font-bold uppercase tracking-widest mb-1">
                        <BookOpen className="w-4 h-4" />
                        <span>{lang === 'tr' ? 'İnteraktif Repertuvar' : 'Interactive Repertoire'}</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                        {lang === 'tr' ? 'Açılış Gezgini' : 'Opening Explorer'}
                    </h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-400">
                    {lang === 'tr'
                        ? 'Hamleleri adım adım izle veya tıklayarak konuma atla.'
                        : 'Step through classic lines or click any move to jump.'}
                </p>
            </div>

            {/* Master-Detail Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left List (5 cols) */}
                <div className="lg:col-span-5 flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-y-auto lg:max-h-[480px] pb-2 lg:pb-0 lg:pr-1 custom-scrollbar">
                    {OPENINGS.map((opening) => {
                        const Icon = opening.icon;
                        const active = opening.id === activeOpening.id;
                        return (
                            <button
                                key={opening.id}
                                onClick={() => setSelectedId(opening.id)}
                                className={`text-left p-3.5 rounded-2xl border transition-all shrink-0 w-64 lg:w-full flex items-center gap-3.5 ${
                                    active
                                        ? 'bg-aqua/10 border-aqua/60 shadow-lg shadow-aqua/10'
                                        : 'bg-black/30 border-white/[0.07] hover:bg-black/50 hover:border-white/15'
                                }`}
                            >
                                <div
                                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                                        active ? 'bg-aqua text-black' : 'bg-white/[0.06] text-slate-400'
                                    }`}
                                >
                                    <Icon className="w-5 h-5" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-2">
                                        <h3
                                            className={`font-extrabold text-sm truncate ${
                                                active ? 'text-aqua' : 'text-white'
                                            }`}
                                        >
                                            {opening.name[lang] || opening.name.en}
                                        </h3>
                                        <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-white/[0.07] text-slate-300 shrink-0">
                                            {opening.eco}
                                        </span>
                                    </div>
                                    <p className="text-[11px] font-mono text-slate-400 truncate mt-0.5">
                                        {opening.moves}
                                    </p>
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* Right Detail & Live Simulation (7 cols) */}
                <div className="lg:col-span-7 bg-black/35 border border-white/[0.08] rounded-2xl p-5 sm:p-6 flex flex-col items-center">
                    <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2.5">
                            <h3 className="text-xl font-black text-white">
                                {activeOpening.name[lang] || activeOpening.name.en}
                            </h3>
                            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-aqua/15 border border-aqua/30 text-aqua">
                                {activeOpening.eco}
                            </span>
                        </div>
                        <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.06] text-slate-300">
                            {activeOpening.style[lang] || activeOpening.style.en}
                        </span>
                    </div>

                    <p className="text-sm text-slate-400 leading-relaxed mb-5 w-full">
                        {activeOpening.description[lang] || activeOpening.description.en}
                    </p>

                    <OpeningSimulation
                        key={activeOpening.id}
                        pgn={activeOpening.moves}
                        boardTheme={boardTheme}
                        lang={lang}
                    />
                </div>
            </div>
        </div>
    );
}
