/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        turmeric: '#E3A008',
        saffron: '#D97706',
        chutney: '#5B7B3B',
        brinjal: '#4A2545',
        kansa: '#8C7A5E',
        cream: '#FBF3E4',
        tamarind: '#7A2E2E',
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
