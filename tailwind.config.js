/** Tailwind build config. Run `npm run build:css` after changing classes in any .html or assets/*.js file. */
module.exports = {
  content: ["./*.html", "./assets/**/*.js"],
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: "#FFFFFF", light: "#F8F6F2", deep: "#F1EDE7" },
        ink: { DEFAULT: "#17130F", soft: "#5B524B", faint: "#8A8079" },
        wine: { DEFAULT: "#6B2E35", light: "#8E4A50", tint: "#F4E9E6", glow: "#E6BDB6" },
        copper: { DEFAULT: "#BE7238", deep: "#80481F", tint: "#F7EBDF" },
        night: { DEFAULT: "#15110F", 2: "#201916" }
      },
      fontFamily: {
        sans: ["Geist", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "Times New Roman", "serif"],
        mono: ['"Geist Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"]
      },
      boxShadow: {
        soft: "0 1px 2px rgba(23,19,15,.04), 0 8px 24px -12px rgba(23,19,15,.10)",
        lift: "0 2px 4px rgba(23,19,15,.04), 0 24px 48px -20px rgba(23,19,15,.20)"
      }
    }
  }
};
