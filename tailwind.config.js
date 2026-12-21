/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#FFFFFF',
        mint: {
          DEFAULT: '#F4FAF8',
          soft: '#EAF5F4',
          deep: '#D4E6E3',
        },
        teal: {
          DEFAULT: '#15596D',
          dark: '#0E3F4E',
          deep: '#05262C',
          light: '#1E738B',
        },
        saffron: {
          DEFAULT: '#E0861B',
          dark: '#C4710E',
          soft: '#FFF4E5',
          border: '#F3D6AC',
        },
        herb: {
          DEFAULT: '#2B7A57',
          soft: '#ECF6F1',
        },
        chili: {
          DEFAULT: '#CC4E3B',
          soft: '#FDF0EE',
        },
        sand: {
          DEFAULT: '#FAF7F2',
          deep: '#EFE8DC',
        },
        line: '#E3EAE9',
        ink: {
          DEFAULT: '#101B20',
          muted: '#526269',
          subtle: '#7D8D93',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        xs: '0 1px 2px rgba(16, 27, 32, 0.04)',
        card: '0 1px 3px rgba(16, 27, 32, 0.05), 0 8px 24px -16px rgba(16, 27, 32, 0.14)',
        'card-hover': '0 4px 10px rgba(16, 27, 32, 0.05), 0 18px 38px -18px rgba(21, 89, 109, 0.22)',
        float: '0 2px 6px rgba(16, 27, 32, 0.05), 0 28px 60px -28px rgba(14, 63, 78, 0.28)',
        device: '0 1px 2px rgba(16, 27, 32, 0.08), 0 36px 70px -30px rgba(14, 63, 78, 0.34)',
      },
    },
  },
  plugins: [],
}
