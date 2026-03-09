/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        champagne: "#F7EFD9",
        ivory: "#F5F5F0",
        parchment: "#F0E9D9",
        charcoal: "#2C2C2C",
        slate: "#3A3A3A",
        taupe: "#8B8680",
        bronze: "#B38B6D",
        burgundy: "#800020",
        cognac: "#9A735E",
        mahogany: "#4A0404",
        cream: "#FFFDF5",
        silver: "#C0C0C0",
        platinum: "#E5E4E2",
      },
      fontFamily: {
        cormorant: ["Cormorant Garamond", "serif"],
        playfair: ["Playfair Display", "serif"],
        lora: ["Lora", "serif"],
        montserrat: ["Montserrat", "sans-serif"],
        cinzel: ["Cinzel", "serif"],
      },
      fontSize: {
        xxs: "0.625rem",
      },
      letterSpacing: {
        widest: "0.3em",
      },
      borderWidth: {
        3: "3px",
      },
      animation: {
        "fade-in": "fadeIn 1s ease-in-out",
        "slide-up": "slideUp 0.8s ease-out",
        "pulse-slow": "pulse 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

// Add to your tailwind.config.js
module.exports = {
  theme: {
    extend: {
      animation: {
        fadeIn: "fadeIn 0.5s ease-in-out",
        slideInRight: "slideInRight 0.3s ease-out",
        bounce: "bounce 1s infinite",
        spin: "spin 1s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },
      },
    },
  },
};
