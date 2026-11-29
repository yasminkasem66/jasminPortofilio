/** @type {import('tailwindcss').Config} */

// Theme-aware color tokens. Values live in CSS variables (see src/styles.scss)
// so the same class works in light and dark mode.
const token = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

module.exports = {
  darkMode: 'class',
  content: ["./src/**/*.{html,ts,js}"],
  theme: {
    extend: {
      fontFamily: {
        main: ["Calibre", "San Francisco", "SF Pro Text", "-apple-system", "system-ui", "BlinkMacSystemFont", "Roboto", "sans-serif"],
        code: ["SF Mono", "Fira Code", "Fira Mono", "Roboto Mono", "Lucida Console", "Monaco", "monospace"],
      },
      colors: {
        "main-pink": "#ff64ff",
        "main-navy": "#0a192f",
        page: token('bg'),
        surface: token('surface'),
        "surface-2": token('surface-2'),
        heading: token('heading'),
        strong: token('strong'),
        body: token('body'),
        accent: token('accent'),
        line: token('line'),
      },
      maxWidth: {
        content: '1100px',
      },
      boxShadow: {
        card: '0 10px 30px -15px rgb(var(--c-shadow) / 0.55)',
        'card-hover': '0 20px 30px -15px rgb(var(--c-shadow) / 0.6)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
      },
    },
  },
  plugins: [],
}
