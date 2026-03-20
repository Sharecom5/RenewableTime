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
        'brand-blue': '#1a365d', // Deep Navy
        'brand-red': '#c53030',  // Crimson
        'brand-gold': '#b7791f', // Muted Gold accent
        'brand-black': '#1a202c', // Slate Black
        'brand-gray': '#f7fafc',  // Cool Gray
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Lato"', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 2px 4px rgba(0,0,0,0.05)',
      },
      animation: {
        marquee: 'marquee 25s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
    },
  },
  plugins: [],
}
