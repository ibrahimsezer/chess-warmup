/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
            },
            colors: {
                aqua: {
                    DEFAULT: '#00D2A8',
                    light: '#34E8C3',
                    dark: '#00A886',
                },
                surface: {
                    DEFAULT: '#070b0a',
                    elevated: '#0d1412',
                    card: '#111a17',
                },
                gold: {
                    DEFAULT: '#f59e0b',
                    light: '#fbbf24',
                },
            },
            keyframes: {
                shake: {
                    '10%, 90%': { transform: 'translate3d(-1px, 0, 0)' },
                    '20%, 80%': { transform: 'translate3d(2px, 0, 0)' },
                    '30%, 50%, 70%': { transform: 'translate3d(-4px, 0, 0)' },
                    '40%, 60%': { transform: 'translate3d(4px, 0, 0)' },
                },
                'pop-in': {
                    '0%': { opacity: '0', transform: 'scale(0.92)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
                'flash-target': {
                    '0%': { opacity: '0', transform: 'scale(0.75)' },
                    '25%': { opacity: '0.95', transform: 'scale(1.08)' },
                    '100%': { opacity: '0', transform: 'scale(1.35)' },
                },
            },
            animation: {
                shake: 'shake 0.45s cubic-bezier(.36,.07,.19,.97) both',
                'pop-in': 'pop-in 0.25s ease-out forwards',
                'flash-target': 'flash-target 0.75s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            },
        },
    },
    plugins: [],
};
