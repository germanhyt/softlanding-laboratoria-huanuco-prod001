import typography from "@tailwindcss/typography";
import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      screens: {
        xs: "375px",
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
        "3xl": "1920px",
        "4xl": "2560px",
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "1.2rem",
          md: "1.5rem",
          lg: "2rem",
          xl: "3rem",
          "2xl": "6rem",
        },
      },
      fontFamily: {
        sans: ['"Work Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        /* Paleta Mujeres Tech Huánuco (Figma) */
        mth: {
          blue: "#0E90CC",
          teal: "#0DC7BE",
          cyan: "#0DA5C6",
          graphite: "#3C3C3C",
          gray: "#F0F0F0",
          line: "#C0C0C0",
          dot: "#2F2F2F",
          "dot-off": "#D9D9D9",
        },
        brand: {
          yellow: {
            DEFAULT: "#FFE521",
            soft: "#FADE4B",
            pale: "#FBE653",
          },
          magenta: {
            DEFAULT: "#ED72EF",
            bright: "#EE77F2",
            soft: "#E878EC",
            deep: "#B240A6",
          },
          dark: {
            DEFAULT: "#0F191F",
            deeper: "#050709",
            muted: "#232323",
          },
          mint: {
            DEFAULT: "#41E7AA",
            bright: "#57F7AA",
          },
          blue: {
            DEFAULT: "#E6F0FA",
          },
          neutral: {
            white: "#FFFFFF",
            mist: "#F6F6F6",
            fog: "#F7F6F6",
            black: "#000000",
          },
        },
        primary: {
          DEFAULT: "#FFE521",
          dark: "#F5D800",
        },
        text: {
          DEFAULT: "#000000",
          muted: "#444444",
          soft: "#282828",
        },
        background: {
          DEFAULT: "#FFFFFF",
          muted: "#F4F4F4",
          dark: "#232323",
        },
      },
      backgroundImage: {
        "gradient-primary":
          "linear-gradient(135deg, #FFE521 0%, #ED72EF 100%)",
      },
    },
  },
  plugins: [typography],
} satisfies Config;
