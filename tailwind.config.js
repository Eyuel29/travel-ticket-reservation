/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./screens/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}", "./navigation/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#137fec",
        "primary-content": "#ffffff",
        "background-light": "#f6f7f8",
        "background-dark": "#101922",
        "card-light": "#ffffff",
        "card-dark": "#1C2733",
        success: "#28a745",
        error: "#ec1313",
        warning: "#FFCA28",
        "slate-800": "#1e293b",
        "slate-900": "#0f172a",
      },
      fontFamily: {
        display: ["Inter_700Bold"],
        body: ["Inter_400Regular"],
      }
    },
  },
  plugins: [],
}