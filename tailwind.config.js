/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: '1rem',
    },
    extend: {
      colors: {
        cream: {
          50: '#FFFBF5',
          100: '#FFF8F0',
          200: '#FFEFD9',
          300: '#FFE4BE',
        },
        brown: {
          400: '#A68A64',
          500: '#8B6F47',
          600: '#6E5638',
          700: '#52402A',
        },
        orange: {
          300: '#F0C098',
          400: '#E8A87C',
          500: '#DC8F5E',
        },
        green: {
          400: '#6B8E6B',
          500: '#4A6350',
          600: '#3A4E3E',
        },
        pink: {
          100: '#FBE8E0',
          200: '#F5D5C8',
          300: '#E8B8A8',
        },
        ink: {
          700: '#4A4A4A',
          800: '#333333',
          900: '#1A1A1A',
        },
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', '"LXGW WenKai"', 'Georgia', 'serif'],
        sans: ['-apple-system', 'BlinkMacSystemFont', '"PingFang SC"', '"Helvetica Neue"', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(139, 111, 71, 0.1)',
        'soft-lg': '0 4px 16px rgba(139, 111, 71, 0.12)',
        'soft-xl': '0 8px 24px rgba(139, 111, 71, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        'flame': 'flame 1.5s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        flame: {
          '0%, 100%': { transform: 'scale(1) rotate(-2deg)' },
          '50%': { transform: 'scale(1.1) rotate(2deg)' },
        },
      },
    },
  },
  plugins: [],
};
