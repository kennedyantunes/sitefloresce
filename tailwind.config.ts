import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy:     { DEFAULT: "#4E3B2F", md: "#5A4638" },      /* Marrom texto e 5ª imagem */
        teal:     { DEFAULT: "#667058", lt: "#A9B08F", xs: "#E9E3D8" }, /* Verde musgo, sálvia e bege claro */
        sage:     "#CBB8A3",        /* 4ª imagem - bege quente */
        gold:     { DEFAULT: "#D8CFC2", lt: "#f5ead8" }, /* 3ª imagem - bege médio */
        border:   "#D8CFC2",        /* Bege médio para bordas */
        mid:      "#5A4638",        /* Marrom escuro */
        muted:    "#A9B08F",        /* Verde sálvia */
      },
      fontFamily: {
        cormorant: ["Cormorant Garamond", "serif"],
        outfit:    ["Outfit", "sans-serif"],
      },
      borderRadius: {
        card: "12px",
      },
    },
  },
  plugins: [],
};
export default config;