/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Urbanist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Brand
        brand: {
          DEFAULT: '#5202fd',
          hover: '#4600d6',
          soft: '#a084f0',
        },
        // Surfaces
        ink: '#000000',
        canvas: '#f9f9f9',
        // Text
        muted: '#666666',
        faint: '#aeaeae',
        // Status
        status: {
          blue: '#6c3be2',
          green: '#00a31b',
          orange: '#fb6c00',
          red: '#e40000',
          slate: '#475569',
        },
        line: {
          DEFAULT: 'rgba(0,0,0,0.08)',
          soft: '#f1f5f9',
          card: '#e2e8f0',
          input: '#cbd5e1',
        },
      },
      borderRadius: {
        card: '12px',
        panel: '16px',
      },
      boxShadow: {
        card: '0px 1px 3px 0px rgba(0,0,0,0.04)',
        soft: '0px 5px 20px 0px rgba(0,0,0,0.05)',
        modal: '0px 24px 60px 0px rgba(0,0,0,0.24)',
      },
      letterSpacing: {
        wide5: '0.5px',
      },
    },
  },
  plugins: [],
}
