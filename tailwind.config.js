/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      colors: { ink: '#0F1115', electric: '#1683ff' },
      boxShadow: { glow: '0 0 32px rgba(22, 131, 255, .38)' },
      keyframes: {
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } }
      },
      animation: { marquee: 'marquee var(--marquee-duration, 34s) linear infinite' }
    }
  },
  plugins: []
}
