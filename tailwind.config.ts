import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                cream: {
                    50: '#fdfcfb',
                    100: '#f8f5f2',
                    200: '#f0ebe5',
                    300: '#e8dfd5',
                    400: '#d9cec0',
                    500: '#c9baaa',
                },
                gold: {
                    400: '#d4af37',
                    500: '#c5a028',
                    600: '#b8941f',
                },
                taupe: {
                    400: '#8b7d6b',
                    500: '#7a6f5d',
                    600: '#6b6252',
                }
            },
            fontFamily: {
                serif: ['Playfair Display', 'serif'],
                sans: ['Montserrat', 'sans-serif'],
            },
        },
    },
    plugins: [],
};
export default config;
