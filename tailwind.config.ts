const config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#050816",
        surface: "#0f172a",
        accent: "#38bdf8",
        positive: "#22c55e",
        negative: "#ef4444",
        neutral: "#e5e7eb"
      }
    }
  },
  plugins: []
};

export default config;

