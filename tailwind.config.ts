import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Mirchi Mingle chili red
        brand: {
          DEFAULT: "#e11b22",
          dark: "#b0141a",
          light: "#fff1f1",
          50: "#fff1f1", 100: "#ffdedf", 200: "#ffc3c5", 300: "#ff9599",
          400: "#f9565d", 500: "#ec2830", 600: "#e11b22", 700: "#bd1319",
          800: "#9c1318", 900: "#81161a",
        },
        accent: { DEFAULT: "#f9b418", dark: "#e09f0c" }, // warm gold
        veg: "#2e9e42",
        nonveg: "#e11b22",
      },
      boxShadow: {
        card: "0 1px 3px rgba(16,24,40,.08), 0 1px 2px rgba(16,24,40,.06)",
        pop: "0 10px 40px rgba(129,22,26,.18)",
      },
      borderRadius: { xl2: "1rem" },
    },
  },
  plugins: [],
} satisfies Config;
