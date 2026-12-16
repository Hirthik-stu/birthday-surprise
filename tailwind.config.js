/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#FDF4F7',
          100: '#FBE7EE',
          200: '#F8CFDE',
          300: '#F3AFC7',
          400: '#EC8FAD',
          500: '#E06E95',
          600: '#C95078',
        },
        lavender: {
          50: '#F7F5FC',
          100: '#F0EBF9',
          200: '#E2D9F3',
          300: '#CDBEE8',
          400: '#B49DD9',
          500: '#9A7EC7',
        },
        rosegold: {
          50: '#FBF3F3',
          100: '#F4E2E2',
          200: '#E7C6C7',
          300: '#D49FA1',
          400: '#BC767B',
          500: '#A85C64',
          600: '#8A4A52',
        },
        cream: {
          50: '#FEFBF6',
          100: '#FCF5EA',
          200: '#F7EAD5',
          300: '#EFDABB',
        },
        ink: {
          600: '#6B5B62',
          700: '#4A3D44',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        body: ['"Quicksand"', 'sans-serif'],
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'float-med': 'floatMed 5.5s ease-in-out infinite',
        'fall': 'fall linear forwards',
        'sway': 'sway 3.2s ease-in-out infinite',
        'twinkle': 'twinkle 2.4s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.9s ease-out both',
        'fade-in': 'fadeIn 0.8s ease-out both',
        'fade-out': 'fadeOut 1.1s ease-in forwards',
        'scale-in': 'scaleIn 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'drift': 'drift 16s ease-in-out infinite alternate',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(-2deg)' },
          '50%': { transform: 'translateY(-18px) rotate(2deg)' },
        },
        floatMed: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        fall: {
          '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(105vh) rotate(540deg)', opacity: '0.6' },
        },
        sway: {
          '0%, 100%': { transform: 'translateX(-6px) rotate(-3deg)' },
          '50%': { transform: 'translateX(6px) rotate(3deg)' },
        },
        twinkle: {
          '0%, 100%': { transform: 'scale(0.5) rotate(0deg)', opacity: '0.25' },
          '50%': { transform: 'scale(1.1) rotate(20deg)', opacity: '1' },
        },
        glow: {
          '0%, 100%': {
            textShadow: '0 0 22px rgba(236, 143, 173, 0.55), 0 0 60px rgba(180, 157, 217, 0.35)',
          },
          '50%': {
            textShadow: '0 0 36px rgba(236, 143, 173, 0.85), 0 0 90px rgba(180, 157, 217, 0.6)',
          },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to: { opacity: '1', transform: 'translateY(0px)' },
        },
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        fadeOut: { from: { opacity: '1' }, to: { opacity: '0' } },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.82)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        drift: {
          '0%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(40px, -30px) scale(1.15)' },
          '100%': { transform: 'translate(-30px, 25px) scale(0.95)' },
        },
      },
    },
  },
  plugins: [],
};
