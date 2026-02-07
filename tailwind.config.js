/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#E71D36", // Eleven's nosebleed red
        secondary: "#011627", // The Void black
        accent: "#FF9F1C", // ARCADE orange
        dark: "#010b14", // Upside Down dark
        light: "#fdfffc",
        "retro-red": "#ff003c",
        "retro-blue": "#00f0ff",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
        display: ['Rubik Glitch', 'cursive'], // For headings
        retro: ['Creepster', 'cursive'], // For specific horror elements
      },
      backgroundImage: {
        'noise': "url('/images/noise.png')",
      },
      animation: {
        'glitch': 'glitch 1s linear infinite',
        'flicker': 'flicker 2s linear infinite',
      },
      keyframes: {
        glitch: {
          '2%, 64%': { transform: 'translate(2px,0) skew(0deg)' },
          '4%, 60%': { transform: 'translate(-2px,0) skew(0deg)' },
          '62%': { transform: 'translate(0,0) skew(5deg)' },
        },
        flicker: {
          '0%, 19.999%, 22%, 62.999%, 64%, 64.999%, 70%, 100%': {
            opacity: '0.99',
            filter: 'drop-shadow(0 0 1px rgba(252, 211, 77)) drop-shadow(0 0 15px rgba(245, 158, 11)) drop-shadow(0 0 1px rgba(252, 211, 77))',
          },
          '20%, 21.999%, 63%, 63.999%, 65%, 69.999%': {
            opacity: '0.4',
            filter: 'none',
          },
        },
      },
    },
  },
  plugins: [],
}
