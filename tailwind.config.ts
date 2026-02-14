import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: "#0A2540",
                    50: "#E8EDF2",
                    100: "#C5D0DE",
                    200: "#8FA1BC",
                    300: "#5A729A",
                    400: "#2E4A70",
                    500: "#0A2540",
                    600: "#081E34",
                    700: "#061728",
                    800: "#04101C",
                    900: "#020910",
                },
                accent: {
                    DEFAULT: "#2EC4B6",
                    50: "#E8F8F6",
                    100: "#C5EDE9",
                    200: "#8EDBD3",
                    300: "#57C9BD",
                    400: "#2EC4B6",
                    500: "#259E93",
                    600: "#1C7870",
                    700: "#14524D",
                    800: "#0B2C2A",
                    900: "#031614",
                },
                dark: {
                    bg: "#071c1f",
                    card: "#0B1220", // Keeping this as fallback, but globals.css will override with glass effect
                    text: "#f5fdfd",
                },
                text: {
                    dark: "#0F172A",
                    muted: "#64748B",
                },
                surface: {
                    light: "#F8FAFC",
                },
            },
            fontFamily: {
                playfair: ["Playfair Display", "serif"],
                inter: ["Inter", "sans-serif"],
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
            },
            animation: {
                "fade-up": "fadeUp 0.6s ease-out forwards",
                "fade-in": "fadeIn 0.5s ease-out forwards",
                float: "float 6s ease-in-out infinite",
                pulse_slow: "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
            },
            keyframes: {
                fadeUp: {
                    "0%": { opacity: "0", transform: "translateY(30px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                float: {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-10px)" },
                },
            },
        },
    },
    plugins: [],
};

export default config;
