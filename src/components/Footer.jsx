import React from 'react';

export default function Footer({ t, onStartGame }) {
    const modeLinks = [
        { id: 'color', label: t.menu.modes.color.title },
        { id: 'coordinate', label: t.menu.modes.coordinate.title },
        { id: 'piece_move', label: t.menu.modes.piece_move.title },
        { id: 'blind_coordinate', label: t.menu.modes.blind.title },
        { id: 'mate_in_1', label: t.menu.modes.mate_in_1.title },
        { id: 'knight_path', label: t.menu.modes.knight_path.title },
        { id: 'hanging_piece', label: t.menu.modes.hanging_piece.title },
    ];

    const exploreLinks = [
        { href: '#openings', label: t.nav.openings },
        { href: '#pieces', label: t.nav.pieces },
        { href: '#news', label: t.nav.news },
        { href: '#faq', label: t.nav.faq },
    ];

    return (
        <footer className="w-full bg-[#050807] text-slate-300 border-t border-white/[0.07] mt-auto">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-10">
                    {/* Brand & Summary */}
                    <div className="md:col-span-5">
                        <div className="flex items-center gap-2.5 mb-3">
                            <img
                                src="/chesswarmup-logo.png"
                                alt="Chess Warmup"
                                className="w-8 h-8 rounded-lg object-contain bg-white/5 p-1 border border-white/10"
                            />
                            <span className="text-xl font-black tracking-tight text-white">
                                CHESS<span className="text-aqua">WARMUP</span>
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
                            {t.footer.desc}
                        </p>
                    </div>

                    {/* Game Modes Column */}
                    <div className="md:col-span-4">
                        <h4 className="font-extrabold text-xs uppercase tracking-widest text-aqua mb-4">
                            {t.footer.modesTitle}
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                            {modeLinks.map((m) => (
                                <li key={m.id}>
                                    <button
                                        onClick={() => onStartGame && onStartGame(m.id)}
                                        className="text-slate-400 hover:text-aqua transition-colors text-left"
                                    >
                                        {m.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Explore Column */}
                    <div className="md:col-span-3">
                        <h4 className="font-extrabold text-xs uppercase tracking-widest text-aqua mb-4">
                            {t.footer.exploreTitle}
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                            {exploreLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="text-slate-400 hover:text-aqua transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Copyright & Socials */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t border-white/[0.06]">
                    <p className="text-xs text-slate-500 text-center sm:text-left">
                        © {new Date().getFullYear()} Chess Warmup —{' '}
                        <a
                            href="https://ibrahimsezer.github.io"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-aqua transition-colors font-semibold"
                        >
                            İbrahim Sezer
                        </a>
                        . {t.footer.rights}
                    </p>

                    <div className="flex items-center gap-3">
                        <a
                            href="https://www.linkedin.com/in/ibrahim-sezer/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="p-2 rounded-xl bg-white/[0.06] text-slate-300 hover:bg-aqua hover:text-black transition-all border border-white/10"
                        >
                            <svg role="img" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                                <path d="M12 0C5.372 0 0 5.373 0 12s5.372 12 12 12 12-5.373 12-12S18.628 0 12 0zM5.379 4.768h1.74c.147 0 .288.004.424.01a.376.376 0 01.303.152.684.684 0 01.11.364c.007.149.01.31.01.484v12.093c0 .176.004.37.01.587.006.216-.024.377-.091.485-.054.094-.174.17-.363.222a.754.754 0 01-.304.02 2.533 2.533 0 00-.323-.02H5.702c-.149 0-.286-.006-.415-.02a.572.572 0 01-.314-.12.48.48 0 01-.12-.304 4.164 4.164 0 01-.02-.424V6.203c0-.188-.004-.41-.01-.667-.007-.255.024-.437.09-.545a.595.595 0 01.264-.202c.04 0 .078-.004.11-.01a.536.536 0 01.092-.011zm10.527 3.687c.201-.008.386-.001.548.019.565.032 1.053.144 1.464.338.539.257.963.634 1.273 1.133.095.148.168.307.222.475.055.169.11.34.164.515.026.108.042.21.05.304.005.094.023.19.05.284 0 .08.007.134.02.16.027.19.04.385.04.587v5.661c0 .257-.004.503-.01.738-.008.237-.105.39-.294.456a.91.91 0 01-.283.04h-1.415c-.163 0-.307-.01-.435-.03a.418.418 0 01-.293-.173.613.613 0 01-.09-.313 8.825 8.825 0 01-.01-.416v-4.426c0-.5-.02-.961-.06-1.386-.042-.424-.163-.785-.365-1.082a1.427 1.427 0 00-.668-.51c-.186-.095-.488-.156-.827-.156-.397 0-.74.083-.912.207-.139.057-.26.124-.362.197-.433.31-.688.762-.77 1.354-.08.594-.123 1.261-.123 2.002v4.125c0 .121-.02.223-.06.304a.42.42 0 01-.323.262c-.149.027-.33.04-.545.04H10.88c-.15 0-.297-.006-.446-.02-.148-.013-.256-.06-.323-.142-.095-.12-.139-.294-.131-.525.006-.23.009-.446.009-.647V9.6c0-.147.004-.282.01-.403a.507.507 0 01.112-.305.24.24 0 01.132-.09c.06-.02.124-.037.191-.05h.102c.068-.014.138-.022.212-.022h1.06c.109 0 .214.005.316.012.1.006.19.023.271.05.095.04.16.1.193.181.03.072.03.147.054.24.056.23.118.486.291.508.08.01.159-.025.224-.09.031-.022.114-.11.14-.144.095-.114.28-.278.388-.346.078-.058.142-.1.202-.136.192-.134.483-.261.832-.36.014-.006.028-.012.042-.016.112-.036.225-.062.342-.077l.159-.029c.224-.038.442-.06.643-.068Z" />
                            </svg>
                        </a>
                        <a
                            href="https://github.com/ibrahimsezer"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="p-2 rounded-xl bg-white/[0.06] text-slate-300 hover:bg-aqua hover:text-black transition-all border border-white/10"
                        >
                            <svg role="img" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                            </svg>
                        </a>
                        <a
                            href="https://ibrahimsezer.github.io"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Portfolio Website"
                            className="p-2 rounded-xl bg-white/[0.06] text-slate-300 hover:bg-aqua hover:text-black transition-all border border-white/10 text-xs font-mono font-bold px-3"
                        >
                            Portfolio
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
