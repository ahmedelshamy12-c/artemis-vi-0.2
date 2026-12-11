/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        space: {
          black: '#03040a',
          navy: '#070b16',
          deep: '#0a0f1e',
          panel: '#0d1424',
          border: '#1c2440',
        },
        gold: {
          DEFAULT: '#d4af6a',
          light: '#f0d8a8',
          dim: '#8a6f3f',
        },
        accent: {
          blue: '#4fb6ff',
          cyan: '#6fe3ff',
          orange: '#ff8a4c',
        },
      },
      fontFamily: {
        display: ['"Cinzel"', '"Orbitron"', 'serif'],
        body: ['"Rajdhani"', '"Segoe UI"', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 30px rgba(79, 182, 255, 0.25)',
        'glow-gold': '0 0 24px rgba(212, 175, 106, 0.35)',
        panel: '0 12px 48px rgba(0, 0, 0, 0.6)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        shimmer: 'shimmer 3s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(10px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
