/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#050505',
        panel: 'rgba(255, 255, 255, 0.06)',
        line: 'rgba(255, 255, 255, 0.14)',
        neon: '#7fffd4',
        accent: '#60a5fa',
      },
      fontFamily: {
        display: ['"Outfit"', 'sans-serif'],
        body: ['"Manrope"', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 0 28px rgba(127, 255, 212, 0.3)',
        card: '0 20px 50px rgba(0, 0, 0, 0.45)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 rgba(127,255,212,0.2)' },
          '50%': { boxShadow: '0 0 24px rgba(127,255,212,0.55)' },
        },
        ripple: {
          '0%': { transform: 'scale(0.7)', opacity: '0.45' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.6s ease-in-out infinite',
        ripple: 'ripple 1.2s ease-out infinite',
      },
    },
  },
  plugins: [],
}
