import React, { useEffect, useState } from 'react';

const SplashScreen = () => {
    const [show, setShow] = useState(() => {
        if (typeof window === 'undefined') return false;
        return !sessionStorage.getItem('cw_splash_seen');
    });
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        if (!show) return;
        sessionStorage.setItem('cw_splash_seen', '1');

        const startTimer = setTimeout(() => {
            setAnimate(true);
        }, 450);

        const endTimer = setTimeout(() => {
            setShow(false);
        }, 1000);

        return () => {
            clearTimeout(startTimer);
            clearTimeout(endTimer);
        };
    }, [show]);

    if (!show) return null;

    return (
        <div
            onClick={() => setShow(false)}
            className="fixed inset-0 z-50 flex items-center justify-center cursor-pointer"
            aria-hidden="true"
        >
            <div
                className={`absolute left-0 top-0 w-1/2 h-full bg-[#070b0a] transition-transform duration-500 ease-in-out ${
                    animate ? '-translate-x-full' : 'translate-x-0'
                }`}
            />
            <div
                className={`absolute right-0 top-0 w-1/2 h-full bg-[#070b0a] transition-transform duration-500 ease-in-out ${
                    animate ? 'translate-x-full' : 'translate-x-0'
                }`}
            />

            <div
                className={`relative z-10 flex items-center gap-2 text-4xl sm:text-6xl font-black tracking-tight transition-all duration-400 transform ${
                    animate ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
                }`}
            >
                <span className="text-white">CHESS</span>
                <span className="text-aqua">WARMUP</span>
            </div>
        </div>
    );
};

export default SplashScreen;
