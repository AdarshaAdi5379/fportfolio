/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './index.html',
        './src/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                bed: {
                    DEFAULT: '#E2AB2E',
                    lit: '#EBB941',
                    edge: '#C7921E',
                },
                carbon: {
                    DEFAULT: '#172122',
                    slate: '#233032',
                    muted: '#334345',
                },
                ivory: {
                    DEFAULT: '#F3EDE0',
                    warm: '#E8DFCA',
                },
                vermilion: {
                    DEFAULT: '#B83527',
                    dark: '#93271C',
                },
                bottle: {
                    DEFAULT: '#1E593A',
                    dark: '#16422B',
                },
                ink: {
                    primary: '#172122',
                    secondary: '#263234',
                    muted: '#3D4744',
                    onDark: '#F3EDE0',
                    onDarkMuted: '#C5CEC9',
                },
            },
            fontFamily: {
                display: ['"Barlow Condensed"', 'system-ui', 'sans-serif'],
                sans: ['"Source Sans 3"', 'system-ui', '-apple-system', 'sans-serif'],
                mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
            },
            maxWidth: {
                shell: '1260px',
            },
            keyframes: {
                'modal-in': {
                    '0%': { opacity: '0', transform: 'translateY(8px) scale(0.985)' },
                    '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
                },
            },
            animation: {
                'modal-in': 'modal-in 200ms cubic-bezier(0.16, 1, 0.3, 1)',
            },
        },
    },
    plugins: [],
}
