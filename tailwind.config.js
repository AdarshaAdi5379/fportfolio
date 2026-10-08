/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './index.html',
        './src/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                editorial: {
                    bg: '#FFFFFF',
                    surface: '#F6F6F6',
                    text: '#141414',
                    muted: '#8C8C8C',
                    border: '#E8E8E8',
                    accent: '#D9E1C5',
                    'accent-hover': '#CED8B8',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
            },
            fontSize: {
                'hero-fluid': 'clamp(2.75rem, 6.5vw, 6.25rem)',
                'section-fluid': 'clamp(2rem, 4.5vw, 3.75rem)',
                'project-fluid': 'clamp(1.75rem, 3.8vw, 3rem)',
                'meta': ['0.75rem', { lineHeight: '1.2', letterSpacing: '0.18em' }],
                'meta-sm': ['0.6875rem', { lineHeight: '1.2', letterSpacing: '0.2em' }],
            },
            letterSpacing: {
                editorial: '0.18em',
                'editorial-wide': '0.24em',
            },
            maxWidth: {
                'editorial': '1320px',
            },
            spacing: {
                'section-desktop': '140px',
                'section-mobile': '80px',
            },
        },
    },
    plugins: [],
}
