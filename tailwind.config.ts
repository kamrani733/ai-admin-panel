import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        "main-bg": "rgba(244, 246, 248, 1)",
        "secondary-bg": "rgba(51, 102, 255, 1)",
        "white-bg": "rgba(255, 255, 255, 1)",
        "border-gray": "rgba(235, 235, 235, 1)",
      },
      boxShadow: {
        "custom-lg": "-40px 40px 80px -8px rgba(145, 158, 171, 0.24)",
        "blue-sm": "0px 8px 16px 0px rgba(51, 102, 255, 0.15)",
      },
      borderRadius: {
        custom: "20px",
      },
      borderWidth: {
        "1": "1px",
      },
    },
  },
  plugins: [],
}

export default config