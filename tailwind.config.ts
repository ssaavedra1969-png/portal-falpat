/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: 'rgb(var(--bg) / <alpha-value>)',
          card: 'rgba(var(--surface-solid), var(--surface-alpha))',
          cardHover: 'rgba(var(--surface-solid), var(--surface-hover-alpha))',
        },
        brand: {
          purple: 'rgb(var(--purple) / <alpha-value>)',
          cyan: 'rgb(var(--cyan) / <alpha-value>)',
        },
        txt: {
          primary: 'rgb(var(--text) / <alpha-value>)',
          secondary: 'rgb(var(--text-sec) / <alpha-value>)',
          muted: 'rgb(var(--text-muted) / <alpha-value>)',
        },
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
