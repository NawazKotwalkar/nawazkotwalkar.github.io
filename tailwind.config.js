/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F6F1E9',
        parchment: '#EFE7DA',
        mahogany: '#1E1510',
        espresso: '#2C1E16',
        walnut: '#4A3427',
        copper: '#9E5B3B',
        bronze: '#B8864D',
        champagne: '#D6B98C',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        signature: ['"Cinzel Decorative"', '"Cormorant Garamond"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
