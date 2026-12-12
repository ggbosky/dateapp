/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF8F0',
        blush: { 50: '#FFF1F3', 100: '#FFE1E6', 200: '#FFC9D3', 300: '#FFA3B5', 400: '#F7778F' },
        peach: { 100: '#FFE8D9', 200: '#FFD3B6', 300: '#FFB98E' },
        wine: { 500: '#A3264B', 600: '#8B1E3F', 700: '#6E1631', 800: '#4F0F23' },
      },
      fontFamily: {
        sans: ['Nunito', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
        hand: ['Caveat', 'cursive'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(139, 30, 63, 0.25)',
        polaroid: '0 18px 40px -18px rgba(79, 15, 35, 0.45)',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        pop: { '0%': { transform: 'scale(0.85)', opacity: '0' }, '70%': { transform: 'scale(1.04)', opacity: '1' }, '100%': { transform: 'scale(1)' } },
        wiggle: { '0%,100%': { transform: 'rotate(-3deg)' }, '50%': { transform: 'rotate(3deg)' } },
        fadeUp: { '0%': { transform: 'translateY(14px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        fall: { '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '1' }, '100%': { transform: 'translateY(110vh) rotate(360deg)', opacity: '0' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        pop: 'pop 0.45s cubic-bezier(0.2, 0.9, 0.3, 1.2) both',
        wiggle: 'wiggle 1.2s ease-in-out infinite',
        fadeUp: 'fadeUp 0.45s ease-out both',
        fall: 'fall linear forwards',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
};
