/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(195, 100%, 97%)',
            '100': 'hsl(195, 100%, 94%)',
            '200': 'hsl(195, 100%, 86%)',
            '300': 'hsl(195, 100%, 76%)',
            '400': 'hsl(195, 100%, 64%)',
            '500': 'hsl(195, 100%, 50%)',
            '600': 'hsl(195, 100%, 40%)',
            '700': 'hsl(195, 100%, 32%)',
            '800': 'hsl(195, 100%, 24%)',
            '900': 'hsl(195, 100%, 16%)',
            '950': 'hsl(195, 100%, 10%)',
            DEFAULT: '#44cfff'
        },
        'neutral-50': '#ededed',
        'neutral-100': '#ffffff',
        'neutral-200': '#757575',
        'neutral-300': '#a1a1a1',
        'neutral-400': '#000000',
        'neutral-500': '#0a0a0a',
        background: '#000000',
        foreground: '#ededed'
    },
    fontFamily: {
        sans: [
            'Geist',
            'sans-serif'
        ],
        mono: [
            'Ioskeley Mono Term',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: '16px',
                letterSpacing: '0.8px'
            }
        ],
        '11': [
            '11px',
            {
                lineHeight: '17.6px',
                letterSpacing: '0.88px'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: '20.8px'
            }
        ],
        '15': [
            '15px',
            {
                lineHeight: '24px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '52': [
            '52px',
            {
                lineHeight: '54.08px',
                letterSpacing: '-2.34px'
            }
        ]
    },
    spacing: {
        '1': '4px',
        '3': '12px',
        '4': '16px',
        '6': '24px',
        '8': '32px'
    },
    boxShadow: {
        none: 'rgb(68, 207, 255) 0px 0px 0px 1px, oklab(0.800529 -0.0934209 -0.0956842 / 0.2) 0px 0px 0px 4px'
    },
    screens: {
        xl: '1265px'
    },
    transitionDuration: {
        '100': '0.1s',
        '140': '0.14s',
        '150': '0.15s',
        '800': '0.8s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.2, 0.7, 0.2, 1)'
    },
    container: {
        center: true,
        padding: '32px'
    },
    maxWidth: {
        container: '1200px'
    }
},
  },
};
