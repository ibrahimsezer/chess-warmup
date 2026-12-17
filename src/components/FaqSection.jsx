import React, { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';

export default function FaqSection({ t }) {
    const [openIdx, setOpenIdx] = useState(0);

    return (
        <div className="w-full flex flex-col gap-5">
            <div className="flex items-center gap-4">
                <h2 className="text-2xl sm:text-3xl font-black text-white shrink-0 tracking-tight flex items-center gap-2.5">
                    <HelpCircle className="w-6 h-6 text-aqua" />
                    {t.faq.title}
                </h2>
                <div className="h-[1px] bg-gradient-to-r from-aqua/40 to-transparent w-full hidden sm:block" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {t.faq.items.map((item, idx) => {
                    const isOpen = openIdx === idx;
                    return (
                        <div
                            key={idx}
                            className={`glass-panel rounded-2xl transition-all duration-200 ${
                                isOpen ? 'border-aqua/40' : 'hover:border-white/15'
                            }`}
                        >
                            <button
                                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                                aria-expanded={isOpen}
                                className="w-full p-5 text-left flex items-start justify-between gap-3"
                            >
                                <h3 className={`font-bold text-sm sm:text-base leading-snug ${isOpen ? 'text-aqua' : 'text-white'}`}>
                                    {item.q}
                                </h3>
                                <ChevronDown
                                    className={`w-4 h-4 text-slate-400 shrink-0 mt-0.5 transition-transform duration-200 ${
                                        isOpen ? 'rotate-180 text-aqua' : ''
                                    }`}
                                />
                            </button>
                            {isOpen && (
                                <div className="px-5 pb-5 pt-0 text-xs sm:text-sm text-slate-400 leading-relaxed">
                                    {item.a}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
