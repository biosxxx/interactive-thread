import type { Config } from 'tailwindcss';

export default {
  content: ['./app.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        shell: {
          950: '#070b12',
          900: '#0d1522',
          850: '#122033',
          800: '#1a2a3d',
        },
        metal: {
          50: '#f7f7f5',
          100: '#e6e5df',
          200: '#cbc8be',
          300: '#a8a293',
        },
        signal: {
          ok: '#4fe08e',
          caution: '#f8bf63',
          no: '#ff7474',
          info: '#7db7ff',
        },
      },
      boxShadow: {
        panel: '0 20px 45px rgba(0, 0, 0, 0.28)',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', '"Segoe UI"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        'shell-grid':
          'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
} satisfies Config;
