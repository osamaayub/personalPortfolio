/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Theme-aware colors: values swap with the `.dark` class (see globals.css),
      // so components don't need paired light/dark utilities.
      colors: {
        canvas: token("canvas"),
        surface: token("surface"),
        "surface-2": token("surface-2"),
        line: token("line"),
        ink: token("ink"),
        "ink-muted": token("ink-muted"),
        "ink-subtle": token("ink-subtle"),
        brand: token("brand"),
        "brand-soft": token("brand-soft"),
        "brand-ink": token("brand-ink"),
        action: token("action"),
        accent: token("accent"),
      },
      fontFamily: {
        display: ["var(--font-display)", "var(--font-archivo)", "sans-serif"],
        sans: ["var(--font-archivo)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 12px 32px -20px rgb(var(--shadow) / 0.35)",
      },
    },
  },
  plugins: [],
  darkMode: "class",
};
