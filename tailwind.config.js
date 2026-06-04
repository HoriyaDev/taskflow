/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        taskflow: {
          bg: '#F8FAFC',
          primary: '#5B4FD9',
          navy: '#1E1B4B',
          muted: '#464555',
          card: '#EDE9FE',
        },
      },
    },
  },
  plugins: [],
};
