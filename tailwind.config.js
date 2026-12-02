/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        parchment: '#F3EEE5',
        sand: { DEFAULT: '#E6DBCA', light: '#F8F3EB', dark: '#D7C8B3' },
        ink: '#202923',
        wine: '#6E2A2E',
        olive: '#58624B',
        gold: '#B48B55',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Songti SC"', '"STSong"', '"Noto Serif CJK SC"', '"Source Han Serif SC"', 'serif'],
        sans: ['Manrope', '"PingFang SC"', '"Hiragino Sans GB"', '"Microsoft YaHei"', 'system-ui', 'sans-serif'],
      },
      spacing: { 13: '3.25rem', 18: '4.5rem', 22: '5.5rem' },
      letterSpacing: { widest2: '0.22em' },
      boxShadow: {
        soft: '0 20px 60px rgba(31, 28, 22, 0.08)',
        fabric: '0 30px 80px rgba(31, 28, 22, 0.25)',
      },
      keyframes: {
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'fade-out': { from: { opacity: '1' }, to: { opacity: '0' } },
        'drawer-in': { from: { transform: 'translateX(100%)' }, to: { transform: 'translateX(0)' } },
        'drawer-out': { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(100%)' } },
        'drawer-left-in': { from: { transform: 'translateX(-100%)' }, to: { transform: 'translateX(0)' } },
        'drawer-left-out': { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-100%)' } },
        'search-in': { from: { opacity: '0', transform: 'translateY(-24px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        'search-out': { from: { opacity: '1', transform: 'translateY(0)' }, to: { opacity: '0', transform: 'translateY(-24px)' } },
        'page-in': { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        announce: { from: { opacity: '0', transform: 'translateY(3px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
      animation: {
        'fade-in': 'fade-in .25s ease-out both',
        'fade-out': 'fade-out .2s ease-in both',
        'drawer-in': 'drawer-in .45s cubic-bezier(.22,.8,.24,1) both',
        'drawer-out': 'drawer-out .3s cubic-bezier(.4,0,.7,.2) both',
        'drawer-left-in': 'drawer-left-in .45s cubic-bezier(.22,.8,.24,1) both',
        'drawer-left-out': 'drawer-left-out .3s cubic-bezier(.4,0,.7,.2) both',
        'search-in': 'search-in .4s cubic-bezier(.22,.8,.24,1) both',
        'search-out': 'search-out .25s ease-in both',
        page: 'page-in .55s cubic-bezier(.22,.8,.24,1) both',
        announce: 'announce .55s ease both',
      },
    },
  },
  plugins: [],
}
