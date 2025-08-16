// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark Elegant Theme
        background: '#1e1e2e',   // main background
        navbar: '#0f172a',       // navbar & footer
        primary: '#c084fc',      // buttons, highlights
        hover: '#a855f7',        // hover states
        title: '#f472b6',        // headings, important text
        text: '#f5f5f5',         // body text
        border: '#2c2c3c',         // borders, subtle elements
      },
      fontFamily: {
        sans: ["Raleway", "sans-serif"],
      },
      keyframes: {
        blob: {
          '0%': { transform: 'scale(1)' },
          '33%': { transform: 'scale(1.2)' },
          '66%': { transform: 'scale(0.8)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        blob: 'blob 10s infinite',
      },
      backgroundImage: {
        'skills-gradient':
          'linear-gradient(38.73deg, rgba(204, 0, 187, 0.15) 0%, rgba(201, 32, 184, 0) 50%), linear-gradient(141.27deg, rgba(0, 70, 209, 0) 50%, rgba(0, 70, 209, 0.15) 100%)',
      },
    },
  },
  plugins: [],
};


