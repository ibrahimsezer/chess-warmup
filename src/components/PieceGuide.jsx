import React from 'react';
import { Crown } from 'lucide-react';
import { chessPieces } from '../data/chessPieces';

export default function PieceGuide({ lang }) {
    const ptsLabel = lang === 'tr' ? 'Puan' : 'Pts';

    return (
        <div className="w-full flex flex-col gap-6">
            <div className="flex items-center gap-4">
                <h2 className="text-2xl sm:text-3xl font-black text-white shrink-0 tracking-tight flex items-center gap-2.5">
                    <Crown className="w-6 h-6 text-aqua" />
                    {lang === 'en' ? 'Chess Piece Guide' : 'Satranç Taşları Rehberi'}
                </h2>
                <div className="h-[1px] bg-gradient-to-r from-aqua/40 to-transparent w-full" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
                {chessPieces.map((piece) => (
                    <article
                        key={piece.id}
                        className="group relative glass-panel rounded-3xl p-6 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 hover:border-aqua/45 hover:shadow-[0_12px_40px_-12px_rgba(0,210,168,0.22)]"
                    >
                        {/* Top Badges: Algebraic Notation & Material Value */}
                        <div className="w-full flex items-center justify-between mb-2">
                            <span className="font-mono text-xs font-extrabold px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/10 text-slate-300">
                                {piece.notation}
                            </span>
                            <span className="font-mono text-xs font-extrabold px-2.5 py-1 rounded-lg bg-aqua/10 border border-aqua/25 text-aqua">
                                {piece.value} {piece.value !== '∞' ? ptsLabel : ''}
                            </span>
                        </div>

                        {/* Diamond Image Container */}
                        <div className="relative w-32 h-32 my-4 transition-transform duration-500 group-hover:scale-105">
                            <div className="absolute inset-2 overflow-hidden rotate-45 rounded-[1.4rem] border border-white/10 group-hover:border-aqua/40 transition-colors">
                                <img
                                    src={piece.image}
                                    alt={piece.name[lang]}
                                    loading="lazy"
                                    className="w-[125%] h-[125%] object-cover absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-45"
                                />
                            </div>
                        </div>

                        {/* Text Content */}
                        <div className="relative z-10 flex flex-col items-center gap-2.5 mt-2">
                            <h3 className="text-xl font-black text-white uppercase tracking-wide group-hover:text-aqua transition-colors">
                                {piece.name[lang]}
                            </h3>
                            <div className="h-0.5 w-10 bg-white/10 group-hover:w-20 group-hover:bg-aqua/60 transition-all duration-300" />
                            <p className="text-sm text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
                                {piece.description[lang]}
                            </p>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}
