import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx,mdx}",
    "./sanity/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Proposed palette — revisable. See dragons-site-moodboard.md.
        ink: {
          DEFAULT: "#0A0A0A",   // near-black primary
          soft: "#141414",      // section backgrounds
          line: "#1F1F1F"       // hairlines, dividers
        },
        ember: {
          DEFAULT: "#E04A1F",   // dragon fire accent
          deep: "#B33310",      // hover / pressed
          warm: "#F17A2A"       // highlights on dark
        },
        bone: {
          DEFAULT: "#F5F2EC",   // off-white body text
          muted: "#B8B3A9"      // secondary text
        },
        scale: {
          DEFAULT: "#2F7D3A"    // selective dragon-green highlight
        }
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"]
      },
      letterSpacing: {
        punch: "0.02em",
        huge: "0.08em"
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1.25rem",
          md: "2rem",
          xl: "3rem"
        },
        screens: {
          "2xl": "1440px"
        }
      }
    }
  },
  plugins: []
};

export default config;
