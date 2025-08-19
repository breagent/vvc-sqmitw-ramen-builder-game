import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'rgb(230 57 70)',
          dark: 'rgb(214 40 40)',
          50: 'rgb(254 242 242)',
          100: 'rgb(254 226 226)',
          200: 'rgb(254 202 202)',
          300: 'rgb(252 165 165)',
          400: 'rgb(248 113 113)',
          500: 'rgb(239 68 68)',
          600: 'rgb(230 57 70)',
          700: 'rgb(185 28 28)',
          800: 'rgb(153 27 27)',
          900: 'rgb(127 29 29)',
        },
        secondary: {
          DEFAULT: 'rgb(244 162 97)',
          dark: 'rgb(231 111 81)',
          50: 'rgb(255 247 237)',
          100: 'rgb(255 237 213)',
          200: 'rgb(254 215 170)',
          300: 'rgb(253 186 116)',
          400: 'rgb(251 146 60)',
          500: 'rgb(244 162 97)',
          600: 'rgb(231 111 81)',
          700: 'rgb(217 119 6)',
          800: 'rgb(180 83 9)',
          900: 'rgb(146 64 14)',
        },
        accent: {
          DEFAULT: 'rgb(42 157 143)',
          light: 'rgb(67 170 139)',
          50: 'rgb(240 253 250)',
          100: 'rgb(204 251 241)',
          200: 'rgb(153 246 228)',
          300: 'rgb(94 234 212)',
          400: 'rgb(45 212 191)',
          500: 'rgb(42 157 143)',
          600: 'rgb(13 148 136)',
          700: 'rgb(15 118 110)',
          800: 'rgb(17 94 89)',
          900: 'rgb(19 78 74)',
        },
        success: 'rgb(67 170 139)',
        warning: 'rgb(249 199 79)',
        error: 'rgb(230 57 70)',
        info: 'rgb(39 125 161)',
        surface: {
          DEFAULT: 'rgb(255 255 255)',
          hover: 'rgb(255 245 237)',
          alt: 'rgb(255 248 243)',
        },
        background: {
          DEFAULT: 'rgb(250 249 247)',
          alt: 'rgb(255 248 243)',
        },
        text: {
          primary: 'rgb(45 42 39)',
          secondary: 'rgb(92 85 82)',
          tertiary: 'rgb(139 131 128)',
          inverse: 'rgb(255 255 255)',
          accent: 'rgb(230 57 70)',
        },
        broth: {
          tonkotsu: 'rgb(245 230 211)',
          shoyu: 'rgb(139 69 19)',
          miso: 'rgb(210 105 30)',
          shio: 'rgb(240 229 216)',
          matcha: 'rgb(124 179 66)',
          coffee: 'rgb(62 39 35)',
          dessert: 'rgb(255 182 193)',
        },
        rating: {
          gold: 'rgb(255 215 0)',
          silver: 'rgb(192 192 192)',
          bronze: 'rgb(205 127 50)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans', 'system-ui', 'sans-serif'],
        serif: ['ui-serif', 'Georgia'],
        display: ['Bebas Neue', 'Oswald', 'sans-serif'],
        playful: ['Fredoka', 'Rubik', 'sans-serif'],
        japanese: ['Noto Sans JP', 'Hiragino Sans', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '1rem' }],
        xs: ['0.75rem', { lineHeight: '1rem' }],
        sm: ['0.875rem', { lineHeight: '1.25rem' }],
        base: ['1rem', { lineHeight: '1.5rem' }],
        lg: ['1.125rem', { lineHeight: '1.75rem' }],
        xl: ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1.2' }],
        '6xl': ['3.75rem', { lineHeight: '1.1' }],
        '7xl': ['4.5rem', { lineHeight: '1' }],
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '1' }],
      },
      animation: {
        // Basic animations
        'fade-up': 'fade-up 0.5s ease-out',
        'fade-down': 'fade-down 0.5s ease-out',
        'fade-in': 'fade-in 0.5s ease-out',
        'fade-out': 'fade-out 0.5s ease-out',
        'slide-up': 'slide-up 0.3s ease-out',
        'slide-down': 'slide-down 0.3s ease-out',
        'slide-in-right': 'slide-in-right 0.5s ease-out',
        'slide-in-left': 'slide-in-left 0.5s ease-out',
        'scale-up': 'scale-up 0.3s ease-out',
        'scale-down': 'scale-down 0.3s ease-out',
        
        // Special animations
        'float': 'float 6s ease-in-out infinite',
        'steam': 'steam-rise 3s ease-out infinite',
        'liquid-swirl': 'liquid-swirl 8s ease-in-out infinite',
        'noodle-float': 'noodle-float 4s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 8s ease infinite',
        'blob-morph': 'blob-morph 12s ease-in-out infinite',
        
        // Interactive animations
        'ingredient-drop': 'ingredient-drop 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
        'stir': 'stir 1s ease-in-out',
        'vote-success': 'vote-success 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'vote-shake': 'vote-shake 0.5s',
        
        // Loading animations
        'spin': 'spin 1s linear infinite',
        'spin-slow': 'spin 3s linear infinite',
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce': 'bounce 1s infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'skeleton': 'skeleton-loading 1.5s ease-in-out infinite',
        
        // Gamification animations
        'achievement': 'achievement-unlock 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'points': 'points-burst 1s ease-out',
        'badge-shine': 'badge-shine 3s ease-in-out infinite',
        
        // Utility animations
        'ripple': 'ripple-expand 0.6s ease-out',
        'rotate': 'rotate 3s linear infinite',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-down': {
          from: { opacity: '0', transform: 'translateY(-20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'fade-out': {
          from: { opacity: '1' },
          to: { opacity: '0' },
        },
        'slide-up': {
          from: { transform: 'translateY(100%)' },
          to: { transform: 'translateY(0)' },
        },
        'slide-down': {
          from: { transform: 'translateY(-100%)' },
          to: { transform: 'translateY(0)' },
        },
        'slide-in-right': {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        'slide-in-left': {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(0)' },
        },
        'scale-up': {
          from: { transform: 'scale(0.9)', opacity: '0' },
          to: { transform: 'scale(1)', opacity: '1' },
        },
        'scale-down': {
          from: { transform: 'scale(1.1)', opacity: '0' },
          to: { transform: 'scale(1)', opacity: '1' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '25%': { transform: 'translateY(-20px) rotate(2deg)' },
          '75%': { transform: 'translateY(-10px) rotate(-2deg)' },
        },
        'steam-rise': {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '0.8' },
          '50%': { transform: 'translateY(-40px) scale(1.2)', opacity: '0.5' },
          '100%': { transform: 'translateY(-80px) scale(1.5)', opacity: '0' },
        },
        'liquid-swirl': {
          '0%, 100%': { transform: 'rotate(0deg) scale(1)' },
          '25%': { transform: 'rotate(2deg) scale(1.02)' },
          '50%': { transform: 'rotate(-1deg) scale(1.01)' },
          '75%': { transform: 'rotate(1deg) scale(1.02)' },
        },
        'noodle-float': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg) scaleX(1)' },
          '25%': { transform: 'translateY(-5px) rotate(5deg) scaleX(1.1)' },
          '50%': { transform: 'translateY(3px) rotate(-3deg) scaleX(0.95)' },
          '75%': { transform: 'translateY(-2px) rotate(2deg) scaleX(1.05)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'blob-morph': {
          '0%, 100%': {
            borderRadius: '67% 33% 70% 30% / 30% 68% 32% 70%',
            transform: 'translate(0, 0) scale(1)',
          },
          '25%': {
            borderRadius: '30% 70% 30% 70% / 70% 30% 70% 30%',
            transform: 'translate(20px, -30px) scale(1.1)',
          },
          '50%': {
            borderRadius: '70% 30% 60% 40% / 40% 60% 40% 60%',
            transform: 'translate(-20px, 20px) scale(0.95)',
          },
          '75%': {
            borderRadius: '40% 60% 30% 70% / 60% 40% 70% 30%',
            transform: 'translate(30px, 10px) scale(1.05)',
          },
        },
        'ingredient-drop': {
          '0%': { transform: 'translateY(-100px) rotate(0deg) scale(0.5)', opacity: '0' },
          '50%': { transform: 'translateY(0) rotate(180deg) scale(1.2)', opacity: '1' },
          '70%': { transform: 'translateY(10px) rotate(270deg) scale(0.95)' },
          '100%': { transform: 'translateY(0) rotate(360deg) scale(1)', opacity: '1' },
        },
        'stir': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(720deg)' },
        },
        'vote-success': {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.3) rotate(10deg)' },
          '100%': { transform: 'scale(1) rotate(0)' },
        },
        'vote-shake': {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-5px)' },
          '75%': { transform: 'translateX(5px)' },
        },
        'spin': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.5' },
        },
        'bounce': {
          '0%, 100%': {
            transform: 'translateY(-25%)',
            animationTimingFunction: 'cubic-bezier(0.8, 0, 1, 1)',
          },
          '50%': {
            transform: 'translateY(0)',
            animationTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)',
          },
        },
        'shimmer': {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(100%)' },
        },
        'skeleton-loading': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'achievement-unlock': {
          '0%': { transform: 'translateX(100%) scale(0.8)', opacity: '0' },
          '50%': { transform: 'translateX(0) scale(1.1)', opacity: '1' },
          '100%': { transform: 'translateX(0) scale(1)', opacity: '1' },
        },
        'points-burst': {
          '0%': { transform: 'scale(1) translateY(0)', opacity: '1' },
          '50%': { transform: 'scale(1.5) translateY(-20px)', opacity: '1' },
          '100%': { transform: 'scale(2) translateY(-40px)', opacity: '0' },
        },
        'badge-shine': {
          '0%, 100%': { boxShadow: '0 4px 15px rgba(255, 215, 0, 0.4)' },
          '50%': { boxShadow: '0 4px 25px rgba(255, 215, 0, 0.6)' },
        },
        'ripple-expand': {
          to: { transform: 'scale(4)', opacity: '0' },
        },
        'rotate': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gradient-primary': 'linear-gradient(135deg, rgb(230 57 70), rgb(244 162 97))',
        'gradient-secondary': 'linear-gradient(135deg, rgb(244 162 97), rgb(231 111 81))',
        'gradient-accent': 'linear-gradient(135deg, rgb(42 157 143), rgb(67 170 139))',
        'gradient-gold': 'linear-gradient(135deg, rgb(255 215 0), rgb(255 165 0))',
        'gradient-shine': 'linear-gradient(135deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
      },
      boxShadow: {
        'soft': '0 1px 3px 0 rgb(0 0 0 / 0.05)',
        'medium': '0 4px 6px -1px rgb(0 0 0 / 0.05)',
        'large': '0 10px 15px -3px rgb(0 0 0 / 0.1)',
        'xl': '0 20px 25px -5px rgb(0 0 0 / 0.1)',
        '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.15)',
        'inner-soft': 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
        'glow': '0 0 20px rgb(230 57 70 / 0.3)',
        'glow-secondary': '0 0 20px rgb(244 162 97 / 0.3)',
        'glow-accent': '0 0 20px rgb(42 157 143 / 0.3)',
        'glow-gold': '0 4px 15px rgba(255, 215, 0, 0.4)',
      },
      borderRadius: {
        'sm': '0.25rem',
        'md': '0.5rem',
        'lg': '1rem',
        'xl': '1.5rem',
        '2xl': '2rem',
        '3xl': '3rem',
        'full': '9999px',
        'organic': '67% 33% 70% 30% / 30% 68% 32% 70%',
      },
      transitionDuration: {
        '0': '0ms',
        '150': '150ms',
        '250': '250ms',
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
        '1000': '1000ms',
        '1500': '1500ms',
        '2000': '2000ms',
      },
      transitionTimingFunction: {
        'bounce-in': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'elastic': 'cubic-bezier(0.68, -0.6, 0.32, 1.6)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '120': '30rem',
        '128': '32rem',
        '144': '36rem',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
      screens: {
        'xs': '475px',
        '3xl': '1920px',
      },
      aspectRatio: {
        'bowl': '1 / 1',
        'card': '4 / 3',
        'wide': '16 / 9',
        'ultrawide': '21 / 9',
      },
    },
  },
  plugins: [],
}

export default config