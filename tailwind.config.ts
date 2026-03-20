import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: "#fff8f3",
        surfaceContainerLow: "#faf2ec",
        surfaceContainerLowest: "#ffffff",
        powderPink: "#F3D7DF",
        secondaryFixed: "#ffd9e2",
        roseJam: "#E7A5B8",
        cherryCoulis: "#C95A63",
        primary: "#9e3944",
        primaryContainer: "#be515b",
        cocoaMocha: "#5B342D",
        berryWine: "#7A3948",
        pistachio: "#cfeac7",
        butterYellow: "#F5D889",
        outlineVariant: "rgba(91,52,45,0.15)",
      },
      borderRadius: {
        ceramic: "1.5rem",
        pill: "9999px",
      },
      boxShadow: {
        ambient: "0 10px 30px rgba(91,52,45,0.05)",
        card: "0 14px 40px rgba(91,52,45,0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
