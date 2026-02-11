/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                black: '#000000',
                'dark-purple': '#5C2DD5',
                purple: '#7945FF',
                red: '#FD6687',
                yellow: '#FFCE67',
                white: '#FFFFFF',
            },
            fontFamily: {
                sans: ['"Space Grotesk"', 'sans-serif'],
            },
            boxShadow: {
                '3d': '0 10px 0 #000000',
                '3d-small': '0 5px 0 #000000',
                'inner-shadow': 'inset 0 6px 0 rgba(0, 0, 0, 0.4)',
            },
            keyframes: {
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                dropDisc: {
                    '0%': { transform: 'translateY(-100%)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
            },
            animation: {
                dropDisc: 'dropDisc 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
            },
        },
    },
    plugins: [],
}
