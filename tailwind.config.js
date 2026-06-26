/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Color palette from colorPallet.pdf — premium dark SaaS
        brand: {
          50:  '#f0f4ff',
          100: '#e0e9ff',
          200: '#c2d3ff',
          300: '#94b3fd',
          400: '#608afc',
          500: '#3b65f8',
          600: '#2248ed',
          700: '#1a36d9',
          800: '#1c2fb0',
          900: '#1c2c8b',
          950: '#141b5c',
        },
        surface: {
          0:   '#0a0a0f',
          50:  '#0f0f18',
          100: '#13131e',
          200: '#18182a',
          300: '#1e1e35',
          400: '#252542',
          500: '#2e2e52',
        },
        neutral: {
          50:  '#f8f8fc',
          100: '#eeeef6',
          200: '#d8d8e8',
          300: '#b8b8cc',
          400: '#9090aa',
          500: '#70708a',
          600: '#54546e',
          700: '#3e3e56',
          800: '#2a2a3e',
          900: '#1a1a2e',
        },
        accent: {
          violet: '#7c5af5',
          indigo: '#4f6ef7',
          cyan:   '#06d6d6',
          green:  '#22d3a5',
          amber:  '#f59e0b',
        }
      },
      fontFamily: {
        // fonts.pdf specifies: Inter (sans) + Syne (display)
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['Syne', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '0.875rem' }],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':  'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-up':     'fadeUp 0.4s ease-out forwards',
        'fade-in':     'fadeIn 0.3s ease-out forwards',
        'pulse-slow':  'pulse 4s ease-in-out infinite',
        'float':       'float 6s ease-in-out infinite',
        'shimmer':     'shimmer 2.5s linear infinite',
        'spin-slow':   'spin 8s linear infinite',
        'glow':        'glow 3s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        glow: {
          '0%':   { boxShadow: '0 0 20px rgba(124,90,245,0.3)' },
          '100%': { boxShadow: '0 0 60px rgba(124,90,245,0.7)' },
        },
      },
      screens: {
        xs: '475px',
      },
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
        '350': '350ms',
        '400': '400ms',
      },
    },
  },
  plugins: [],
}
