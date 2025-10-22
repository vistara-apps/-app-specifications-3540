/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 15%, 8%)',
        text: 'hsl(0, 0%, 98%)',
        accent: 'hsl(190, 90%, 50%)',
        danger: 'hsl(0, 84%, 60%)',
        primary: 'hsl(270, 85%, 60%)',
        success: 'hsl(142, 76%, 45%)',
        surface: 'hsl(240, 12%, 12%)',
        warning: 'hsl(38, 92%, 50%)',
        'text-muted': 'hsl(0, 0%, 65%)',
        'surface-hover': 'hsl(240, 12%, 16%)',
      },
      backgroundImage: {
        'gradient-vault': 'linear-gradient(135deg, hsl(270, 85%, 60%), hsl(190, 90%, 50%))',
      },
      animation: {
        'combo-popup': 'comboPopup 400ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'score-count': 'scoreCount 600ms ease-out',
      },
      keyframes: {
        comboPopup: {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '70%': { transform: 'scale(1.2)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px hsl(270, 85%, 60%)' },
          '50%': { boxShadow: '0 0 40px hsl(270, 85%, 60%), 0 0 60px hsl(190, 90%, 50%)' },
        },
        scoreCount: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '40px',
      },
      borderRadius: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(270, 85%, 10%, 0.3)',
        'nft': '0 12px 48px hsla(190, 90%, 50%, 0.25)',
        'glow': '0 0 40px hsla(270, 85%, 60%, 0.4)',
      },
    },
  },
  plugins: [],
}