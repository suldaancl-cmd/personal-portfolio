/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        dark: {
          DEFAULT: '#050607',
          50: '#0a0c0f',
          100: '#0f1116',
          200: '#15181f',
          300: '#1a1e27',
          400: '#202530'
        },
        neon: {
          DEFAULT: '#00f0ff',
          soft: '#4df4ff',
          glow: '#00f0ff'
        }
      },
      fontFamily: {
        sans: ['"Mona Sans"', '"Tajawal"', 'system-ui', '-apple-system', 'sans-serif'],
        arabic: ['"Mona Sans"', '"Tajawal"', 'system-ui', '-apple-system', 'sans-serif']
      },
      backgroundImage: {
        'grid-pattern':
          "linear-gradient(rgba(0,240,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.06) 1px, transparent 1px)",
        'radial-glow':
          'radial-gradient(circle at center, rgba(0,240,255,0.18) 0%, rgba(0,240,255,0) 65%)',
        'neon-gradient':
          'linear-gradient(135deg, #00f0ff 0%, #4df4ff 50%, #00f0ff 100%)'
      },
      boxShadow: {
        neon: '0 0 20px rgba(0, 240, 255, 0.35), 0 0 40px rgba(0, 240, 255, 0.15)',
        'neon-lg': '0 0 30px rgba(0, 240, 255, 0.5), 0 0 80px rgba(0, 240, 255, 0.25)'
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'pulse-neon': 'pulseNeon 3s ease-in-out infinite',
        'spin-slow': 'spin 30s linear infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' }
        },
        pulseNeon: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' }
        }
      }
    }
  },
  plugins: []
};
