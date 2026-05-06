/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Editorial palette: deep navy, warm cream, saffron accent
        ink: {
          DEFAULT: "#0E1B2C",
          50: "#F4F6F9",
          100: "#E5EAF1",
          200: "#C2CCDB",
          300: "#94A2B8",
          400: "#5C6B83",
          500: "#3A4A63",
          600: "#23344E",
          700: "#172639",
          800: "#0E1B2C",
          900: "#070F1A",
        },
        cream: {
          DEFAULT: "#F7F3EC",
          50: "#FDFBF7",
          100: "#F7F3EC",
          200: "#EFE8DB",
          300: "#E2D7C2",
          400: "#CFC0A4",
        },
        saffron: {
          DEFAULT: "#C8862E",
          50: "#FAF1E1",
          100: "#F2DDB1",
          200: "#E5BE74",
          300: "#D49E45",
          400: "#C8862E",
          500: "#A66D1F",
          600: "#7E5217",
        },
        sage: {
          DEFAULT: "#5C7A6B",
          100: "#E0E8E3",
          200: "#B8C9BE",
          300: "#8AA395",
          400: "#5C7A6B",
          500: "#3F5B4D",
        },
      },
      fontFamily: {
        display: ['"Fraunces"', "ui-serif", "Georgia", "serif"],
        sans: ['"DM Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(14, 27, 44, 0.04), 0 8px 24px rgba(14, 27, 44, 0.06)",
        ring: "0 0 0 1px rgba(14, 27, 44, 0.08)",
      },
      backgroundImage: {
        "grain":
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.06 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      },
      animation: {
        "fade-up": "fadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fadeIn 0.5s ease-out both",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
