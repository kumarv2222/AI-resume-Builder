/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                surface: "#F7F6F3",
                accent: {
                    DEFAULT: "var(--accent)",
                },
                slate: {
                    900: "#1A1A1A",
                    500: "#666666",
                    400: "#888888",
                    200: "#E5E5E5",
                    100: "#F0F0F0",
                    50: "#F9F9F9",
                }
            },
            spacing: {
                '2': '8px',
                '4': '16px',
                '6': '24px',
                '10': '40px',
                '16': '64px',
            },
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
