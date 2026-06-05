/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        gorilla: {
          bg:      '#0F0F0D',
          surface: '#1A1A17',
          card:    '#222220',
          border:  '#2E2E2A',
          muted:   '#6B6B60',
          text:    '#E8E8DF',
          sub:     '#A8A89E',
          accent:  '#C8F060',
          pig:     '#FAC775',
          poultry: '#6DE8C0',
          danger:  '#FF6B5B',
        }
      }
    }
  },
  plugins: []
}
