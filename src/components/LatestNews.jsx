import React, { useState, useEffect } from 'react';
import { X, ExternalLink, CalendarDays, Newspaper, ArrowUpRight } from 'lucide-react';
import { latestNews } from '../data/latestNews';

export default function LatestNews({ lang }) {
    const [selectedNews, setSelectedNews] = useState(null);

    useEffect(() => {
        if (!selectedNews) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setSelectedNews(null);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [selectedNews]);

    const isEn = lang === 'en';
    const headerTitle = isEn ? 'Chess World News' : 'Satranç Dünyasından Haberler';
    const sourceLabel = isEn ? 'Source' : 'Kaynak';
    const readMoreLabel = isEn ? 'Read More' : 'Devamını Oku';

    return (
        <div className="w-full flex flex-col gap-5">
            {/* Section Header */}
            <div className="flex items-center gap-4">
                <h2 className="text-2xl sm:text-3xl font-black text-white shrink-0 tracking-tight flex items-center gap-2.5">
                    <Newspaper className="w-6 h-6 text-aqua" />
                    {headerTitle}
                </h2>
                <div className="h-[1px] bg-gradient-to-r from-aqua/40 to-transparent w-full" />
            </div>

            {/* Horizontal Scroll Container */}
            <div className="flex overflow-x-auto gap-4 pb-4 snap-x custom-scrollbar">
                {latestNews.map((news) => (
                    <article
                        key={news.id}
                        onClick={() => setSelectedNews(news)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setSelectedNews(news);
                            }
                        }}
                        className="min-w-[290px] max-w-[310px] h-[230px] glass-panel rounded-2xl p-5 cursor-pointer hover:border-aqua/50 hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between group snap-start focus:outline-none focus:ring-2 focus:ring-aqua"
                    >
                        <div>
                            <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-400 mb-3 uppercase tracking-wider">
                                <span className="flex items-center gap-1.5">
                                    <CalendarDays className="w-3.5 h-3.5 text-aqua" />
                                    {news.date[lang]}
                                </span>
                                <span className="text-[10px] text-slate-400 bg-white/[0.06] px-2 py-0.5 rounded-full">
                                    {news.sourceName}
                                </span>
                            </div>
                            <h3 className="text-base font-extrabold text-white leading-snug mb-2 group-hover:text-aqua transition-colors line-clamp-3">
                                {news.title[lang]}
                            </h3>
                            <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                                {news.content[lang]}
                            </p>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
                            <span className="text-xs font-bold text-aqua flex items-center gap-1 group-hover:gap-1.5 transition-all">
                                {readMoreLabel}
                                <ArrowUpRight className="w-3.5 h-3.5" />
                            </span>
                        </div>
                    </article>
                ))}
            </div>

            {/* Modal */}
            {selectedNews && (
                <div
                    role="dialog"
                    aria-modal="true"
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
                    onClick={() => setSelectedNews(null)}
                >
                    <div
                        className="glass-panel w-full max-w-lg rounded-3xl p-6 sm:p-8 relative shadow-2xl animate-pop-in"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setSelectedNews(null)}
                            aria-label="Close"
                            className="absolute top-4 right-4 p-2 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white rounded-full transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="flex items-center gap-2 text-xs font-bold text-aqua mb-3 uppercase tracking-widest">
                            <CalendarDays className="w-4 h-4" />
                            {selectedNews.date[lang]}
                        </div>

                        <h2 className="text-xl sm:text-2xl font-black text-white mb-5 leading-tight pr-6">
                            {selectedNews.title[lang]}
                        </h2>

                        <div className="max-h-[55vh] overflow-y-auto pr-2 custom-scrollbar mb-6">
                            <p className="text-sm sm:text-base text-slate-300 leading-relaxed whitespace-pre-wrap">
                                {selectedNews.content[lang]}
                            </p>
                        </div>

                        <div className="bg-black/40 rounded-2xl p-4 flex items-center justify-between border border-white/[0.07]">
                            <div className="flex flex-col">
                                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">
                                    {sourceLabel}
                                </span>
                                <span className="font-bold text-white text-sm">{selectedNews.sourceName}</span>
                            </div>
                            <a
                                href={selectedNews.sourceLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 bg-aqua/15 hover:bg-aqua text-aqua hover:text-black px-4 py-2 rounded-xl text-xs font-extrabold transition-all border border-aqua/30"
                            >
                                {sourceLabel}
                                <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
