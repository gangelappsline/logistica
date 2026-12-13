/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#050505',
          900: '#0a0a0a',
          800: '#141414',
          700: '#1f1f1f',
          600: '#2b2b2b',
        },
        crimson: {
          50: '#fdf2f2',
          100: '#fde3e3',
          200: '#fbc9c9',
          300: '#f8a1a1',
          400: '#f36d6d',
          500: '#e5383b',
          600: '#c1121f',
          700: '#9d0e1a',
          800: '#7f0d16',
          900: '#660a12',
        },
        steel: {
          50: '#f7f7f8',
          100: '#efeff1',
          200: '#e2e2e6',
          300: '#c9c9d1',
          400: '#a3a3ae',
          500: '#7c7c89',
          600: '#5c5c68',
          700: '#474752',
          800: '#33333c',
          900: '#1c1c22',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Sora"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0,0,0,0.35)',
        card: '0 4px 24px rgba(0,0,0,0.12)',
        glow: '0 0 0 1px rgba(193,18,31,0.35), 0 8px 32px rgba(193,18,31,0.25)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
