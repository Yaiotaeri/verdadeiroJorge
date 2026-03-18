/** @type {import('tailwindcss').Config} */
export default {
  content: [
     "./src/**/*.{html,js,ts,jsx,tsx}", 
    "./*.html",
  ],
  theme: {
    extend: {
      fontFamily: {
      title: ['Playfair Display', 'serif'],
      body: ['Inter', 'sans-serif'],
    },
    keyframes: {
      openMenu : {
        '0%': {transform: 'translateY(-8rem)'},
        '100%': {transform: 'translateY(0)'},
      },

      closeMenu : {
        '0%': {transform: 'translateY(0)'},
        '100%': {transform: 'translateY(-8rem)'},
      },
      rotateMenu : {
        '0%': {transform: 'rotate(0)'},
        '100%': {transform: 'rotate(90deg)'},
      },
      rotateMenuBack : {
        '0%': {transform: 'rotate(90deg)'},
        '100%': {transform: 'rotate(0)'},
      },
      openCart : {
        '0%': {transform: 'translateX(320px)'},
        '100%': {transform: 'translateX(0)'},
      },
      closeCart : {
        '0%': {transform: 'translateX(0)'},
        '100%': {transform: 'translateX(320px)'},
      }
    },

    animation: {
        openMenu: 'openMenu 0.5s ease-out forwards',
        closeMenu: 'closeMenu 0.5s ease-out forwards',
        rotateMenu: 'rotateMenu 0.5s ease-out forwards',
        rotateMenuBack: 'rotateMenuBack 0.5s ease-out forwards',
        openCart: 'openCart 0.5s ease-out forwards',
        closeCart: 'closeCart 0.5s ease-out forwards',
    },

    },
  },
  plugins: [],
}

