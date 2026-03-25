/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Stitch design tokens
        "primary": "#306f5c",
        "primary-container": "#a9ead3",
        "on-primary": "#ffffff",
        "on-primary-container": "#155847",
        "secondary": "#805b5e",
        "secondary-container": "#feced1",
        "on-secondary-container": "#654446",
        "tertiary": "#6e5c8c",
        "tertiary-container": "#dec8ff",
        "on-tertiary-container": "#503f6d",
        "background": "#fffbff",
        "surface": "#fffbff",
        "surface-container-low": "#fef9ea",
        "surface-container": "#f8f4e3",
        "surface-container-high": "#f2eedd",
        "surface-container-highest": "#ece8d6",
        "surface-container-lowest": "#ffffff",
        "on-surface": "#39382f",
        "on-surface-variant": "#66655a",
        "outline": "#838175",
        "outline-variant": "#bcb9ac",
        "error": "#c0262d",
        "error-container": "#fb5151",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"Share Tech Mono"', 'monospace'],
      },
      borderRadius: {
        DEFAULT: '1rem',
        lg: '2rem',
        xl: '3rem',
        full: '9999px',
      },
    },
  },
  plugins: [],
}
