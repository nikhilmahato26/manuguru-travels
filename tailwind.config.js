/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Premium White & Dark brand palette
        ink: {
          DEFAULT: '#0A0E16', // primary black (deep navy-black)
          900: '#0A0E16',
          800: '#10151F',
          700: '#161C28',
          600: '#1E2533',
        },
        royal: {
          DEFAULT: '#1D4ED8', // accent — royal blue
          light: '#3B6BE8',
          dark: '#1736A8',
          glow: '#2D5BFF',
        },
        silver: {
          DEFAULT: '#A8B0BE', // accent 2 — silver grey
          light: '#D7DCE4',
          dark: '#6B7385',
        },
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(10, 14, 22, 0.18)',
        lux: '0 24px 60px -20px rgba(10, 14, 22, 0.35)',
        glow: '0 0 0 1px rgba(45, 91, 255, 0.15), 0 18px 50px -18px rgba(29, 78, 216, 0.45)',
        'glow-soft': '0 12px 40px -16px rgba(29, 78, 216, 0.35)',
      },
      backgroundImage: {
        'royal-gradient': 'linear-gradient(135deg, #1D4ED8 0%, #2D5BFF 100%)',
        'ink-gradient': 'linear-gradient(160deg, #0A0E16 0%, #161C28 100%)',
        'glass-sheen': 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 100%)',
      },
      backdropBlur: {
        xs: '2px',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
}
