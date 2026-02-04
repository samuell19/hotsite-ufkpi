/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#1e3a8a', // Deep Royal Blue
          light: '#3b82f6',
          dark: '#172554',
        },
        accent: {
          DEFAULT: '#0ea5e9', // Sky Blue
          hover: '#0284c7',
        },
        surface: {
          light: '#f8fafc',
          DEFAULT: '#ffffff',
          dark: '#0f172a',
        },
        text: {
          main: '#1e293b',
          muted: '#64748b',
          light: '#f1f5f9',
        }
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)',
        'card-gradient': 'linear-gradient(to bottom right, #ffffff, #f8fafc)',
      }
    },
  },
  plugins: [],
}
