/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: 'rgb(var(--color-bg-primary-rgb, 9 9 11) / <alpha-value>)',
          secondary: 'rgb(var(--color-bg-secondary-rgb, 18 18 21) / <alpha-value>)',
          card: 'rgb(var(--color-bg-card-rgb, 24 24 27) / <alpha-value>)',
          elevated: 'rgb(var(--color-bg-elevated-rgb, 34 34 38) / <alpha-value>)',
          border: 'rgb(var(--color-border-rgb, 39 39 46) / <alpha-value>)',
          hover: 'rgb(var(--color-bg-hover-rgb, 46 46 56) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(var(--color-accent-rgb, 225 29 72) / <alpha-value>)',
          hover: 'rgb(var(--color-accent-hover-rgb, 255 51 102) / <alpha-value>)',
          subtle: 'rgb(var(--color-accent-rgb, 225 29 72) / 0.15)',
        },
        iron: {
          white: 'rgb(var(--color-text-primary-rgb, 255 255 255) / <alpha-value>)',
          muted: 'rgb(var(--color-text-muted-rgb, 161 161 170) / <alpha-value>)',
          dim: 'rgb(var(--color-text-dim-rgb, 113 113 122) / <alpha-value>)',
          border: 'rgb(var(--color-border-rgb, 39 39 46) / <alpha-value>)',
        }
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 20px -2px rgba(0, 0, 0, 0.08)',
        'accent': 'none',
        'luxury': '0 4px 20px -2px rgba(0, 0, 0, 0.08)',
      }
    },
  },
  plugins: [],
}
