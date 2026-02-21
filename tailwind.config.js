/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                background: "hsl(var(--background))",
                onBackground: "hsl(var(--on-background))",
                surface: "hsl(var(--surface))",
                onSurface: "hsl(var(--on-surface))",
                surfaceVariant: "hsl(var(--surface-variant))",
                onSurfaceVariant: "hsl(var(--on-surface-variant))",
                primary: "hsl(var(--primary))",
                onPrimary: "hsl(var(--on-primary))",
                outline: "hsl(var(--outline))",
                error: "hsl(var(--error))",
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            boxShadow: {
                'neumorphic': '20px 20px 60px #d1d9e6, -20px -20px 60px #ffffff',
                'neumorphic-inset': 'inset 20px 20px 60px #d1d9e6, inset -20px -20px 60px #ffffff',
                '1': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
                '2': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
            }
        },
    },
    plugins: [],
};
