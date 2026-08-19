/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        clay: {
          bg: '#EEF2F6',
          surface: '#F6F8FB',
          card: '#F8FAFD',
          cardAlt: '#EDF2F7',
          border: '#DCE4EC',
          charcoal: '#1A202C',
          muted: '#64748B',
          subtle: '#94A3B8',
          accent: '#6366F1', // Indigo / Zenith signature
          accentHover: '#4F46E5',
          accentLight: '#EEF2FF',
          cyan: '#0EA5E9',
          emerald: '#10B981',
          amber: '#F59E0B',
          rose: '#F43F5E',
          purple: '#8B5CF6',
        },
      },
      borderRadius: {
        '2xl': '20px',
        '3xl': '28px',
        '4xl': '36px',
        'pill': '9999px',
      },
      boxShadow: {
        'clay-sm': '4px 4px 8px #D1D9E6, -4px -4px 8px #FFFFFF',
        'clay-md': '8px 8px 16px #CDD6E4, -8px -8px 16px #FFFFFF',
        'clay-lg': '12px 14px 28px #CAD3E2, -12px -12px 28px #FFFFFF',
        'clay-xl': '16px 20px 36px #C5CFDF, -16px -16px 36px #FFFFFF',
        'clay-inset': 'inset 3px 3px 6px #CBD5E1, inset -3px -3px 6px #FFFFFF',
        'clay-inset-deep': 'inset 5px 5px 10px #C3CFDC, inset -5px -5px 10px #FFFFFF',
        'clay-btn': '6px 6px 12px #CAD5E2, -6px -6px 12px #FFFFFF',
        'clay-btn-active': 'inset 4px 4px 8px #C5D0DE, inset -4px -4px 8px #FFFFFF',
        'clay-accent': '6px 6px 16px rgba(99, 102, 241, 0.35), -6px -6px 16px #FFFFFF',
        'clay-accent-active': 'inset 4px 4px 10px rgba(67, 56, 202, 0.4), inset -3px -3px 8px rgba(255, 255, 255, 0.4)',
        'clay-orb': '0 20px 50px rgba(99, 102, 241, 0.3), inset -10px -10px 25px rgba(67, 56, 202, 0.4), inset 10px 10px 25px rgba(255, 255, 255, 0.8)',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Outfit', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSlow 4s ease-in-out infinite',
        'orb-spin': 'spinSlow 20s linear infinite',
        'wave': 'wave 1.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.02)' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        wave: {
          '0%, 100%': { height: '8px' },
          '50%': { height: '24px' },
        },
      },
    },
  },
  plugins: [],
};
