/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: { DEFAULT: '#0a0a1a', card: 'rgba(255,255,255,0.04)', cardHover: 'rgba(255,255,255,0.07)' },
        brand: { purple: '#6C3CE1', cyan: '#00D4FF' },
        txt: { primary: '#F1F3F8', secondary: '#8E94A8', muted: '#5C6378' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #6C3CE1, #00D4FF)',
        'gradient-brand-r': 'linear-gradient(135deg, #00D4FF, #6C3CE1)',
        'gradient-dark': 'linear-gradient(135deg, #0a0a1a 0%, #12122a 50%, #0a0a1a 100%)',
      },
    },
  },
  plugins: [],
}
