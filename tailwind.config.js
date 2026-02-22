export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#1A5D3A", // Deep Green
                secondary: "#D4E8D4",
                accent: "#F0FDF4",
                dark: "#0F172A",
                "card-dark": "#1E293B",
                "green-card": "#183D2F",
                "brown-card": "#5C4033",
                "orange-card": "#D97706"
            },
            fontFamily: {
                sans: ['Manrope', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
            },
            borderRadius: {
                DEFAULT: "1rem",
                'xl': "1.5rem",
                '2xl': "2rem",
                '3xl': "3rem",
                '4xl': "4rem",
            },
        },
    },
    plugins: [],
}
