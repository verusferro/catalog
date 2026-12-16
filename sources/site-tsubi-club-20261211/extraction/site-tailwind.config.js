/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(162, 26%, 97%)',
            '100': 'hsl(162, 26%, 94%)',
            '200': 'hsl(162, 26%, 86%)',
            '300': 'hsl(162, 26%, 76%)',
            '400': 'hsl(162, 26%, 64%)',
            '500': 'hsl(162, 26%, 50%)',
            '600': 'hsl(162, 26%, 40%)',
            '700': 'hsl(162, 26%, 32%)',
            '800': 'hsl(162, 26%, 24%)',
            '900': 'hsl(162, 26%, 16%)',
            '950': 'hsl(162, 26%, 10%)',
            DEFAULT: '#a1c8bc'
        },
        'neutral-50': '#ffffff',
        'neutral-100': '#000000',
        'neutral-200': '#b1b1b1',
        background: '#a1c8bc',
        foreground: '#ffffff'
    },
    fontFamily: {
        heading: [
            'font_biz_ud_mincho',
            'sans-serif'
        ],
        mono: [
            'font_mono',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: 'normal'
            }
        ],
        '36': [
            '36px',
            {
                lineHeight: 'normal'
            }
        ],
        '28.8': [
            '28.8px',
            {
                lineHeight: 'normal'
            }
        ],
        '16.848': [
            '16.848px',
            {
                lineHeight: 'normal'
            }
        ],
        '14.4': [
            '14.4px',
            {
                lineHeight: 'normal'
            }
        ],
        '13.3333': [
            '13.3333px',
            {
                lineHeight: 'normal'
            }
        ],
        '12.96': [
            '12.96px',
            {
                lineHeight: 'normal'
            }
        ],
        '11.52': [
            '11.52px',
            {
                lineHeight: 'normal',
                letterSpacing: '1.152px'
            }
        ]
    },
    spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '5': '20px',
        '6': '24px'
    },
    borderRadius: {
        sm: '3px',
        full: '50px'
    },
    boxShadow: {
        xs: 'rgba(255, 255, 255, 0.5) 2px 2px 0px 0px'
    },
    screens: {
        md: '768px'
    },
    transitionDuration: {
        '200': '0.2s',
        '500': '0.5s',
        '1100': '1.1s',
        '1300': '1.3s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.22, 1, 0.36, 1)',
        default: 'ease',
        linear: 'linear'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '400px'
    }
},
  },
};
