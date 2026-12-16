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
        'neutral-50': '#a1a1a1',
        'neutral-100': '#757575',
        'neutral-200': '#ededed',
        'neutral-300': '#ffffff',
        'neutral-400': '#cfd4dc',
        'neutral-500': '#000000',
        'neutral-600': '#0c0c0d',
        'neutral-700': '#808080',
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
        '9': [
            '9px',
            {
                lineHeight: '15.3px',
                letterSpacing: '0.8px'
            }
        ],
        '10': [
            '10px',
            {
                lineHeight: '16px',
                letterSpacing: '0.6px'
            }
        ],
        '11': [
            '11px',
            {
                lineHeight: '17.6px',
                letterSpacing: '0.88px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '20.4px'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: '13px'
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
        '28': [
            '28px',
            {
                lineHeight: '33.6px',
                letterSpacing: '-0.98px'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '32px',
                letterSpacing: '-0.64px'
            }
        ],
        '52': [
            '52px',
            {
                lineHeight: '54.08px',
                letterSpacing: '-2.34px'
            }
        ],
        '14.08': [
            '14.08px',
            {
                lineHeight: '23.936px'
            }
        ],
        '13.3333': [
            '13.3333px',
            {
                lineHeight: 'normal'
            }
        ]
    },
    spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '6': '24px',
        '8': '32px',
        '12': '48px',
        '16': '64px'
    },
    borderRadius: {
        md: '6px',
        lg: '12px'
    },
    boxShadow: {
        none: 'rgba(255, 255, 255, 0.13) 0px 0px 0px 1px inset'
    },
    screens: {
        xl: '1265px'
    },
    transitionDuration: {
        '100': '0.1s',
        '120': '0.12s',
        '140': '0.14s',
        '150': '0.15s',
        '180': '0.18s',
        '250': '0.25s',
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
