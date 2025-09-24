// tailwind.config.js (ESM style)
import aspectRatio from "@tailwindcss/aspect-ratio";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [
    aspectRatio, // ✅ works with ESM
  ],
};
