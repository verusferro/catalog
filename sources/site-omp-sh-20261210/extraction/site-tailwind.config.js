/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(316, 92%, 97%)',
            '100': 'hsl(316, 92%, 94%)',
            '200': 'hsl(316, 92%, 86%)',
            '300': 'hsl(316, 92%, 76%)',
            '400': 'hsl(316, 92%, 64%)',
            '500': 'hsl(316, 92%, 50%)',
            '600': 'hsl(316, 92%, 40%)',
            '700': 'hsl(316, 92%, 32%)',
            '800': 'hsl(316, 92%, 24%)',
            '900': 'hsl(316, 92%, 16%)',
            '950': 'hsl(316, 92%, 10%)',
            DEFAULT: '#f84fcc'
        },
        'neutral-50': '#f5f5f5',
        'neutral-100': '#626368',
        'neutral-200': '#c3c4c7',
        'neutral-300': '#ffffff',
        'neutral-400': '#09090b',
        background: '#000000',
        foreground: '#f5f5f5'
    },
    fontFamily: {
        sans: [
            'Geist',
            'sans-serif'
        ],
        mono: [
            'JetBrains Mono',
            'sans-serif'
        ]
    },
    fontSize: {
        '8': [
            '8px',
            {
                lineHeight: '12px',
                letterSpacing: '0.8px'
            }
        ],
        '10': [
            '10px',
            {
                lineHeight: '15px',
                letterSpacing: '2.2px'
            }
        ],
        '11': [
            '11px',
            {
                lineHeight: '16.5px',
                letterSpacing: '2.64px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '18px',
                letterSpacing: '2.16px'
            }
        ],
        '15': [
            '15px',
            {
                lineHeight: '22.5px',
                letterSpacing: '-0.375px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: '24px'
            }
        ],
        '17': [
            '17px',
            {
                lineHeight: '25.5px',
                letterSpacing: '-0.425px'
            }
        ],
        '67.84': [
            '67.84px',
            {
                lineHeight: '66.4832px',
                letterSpacing: '-2.0352px'
            }
        ],
        '17.28': [
            '17.28px',
            {
                lineHeight: '28.08px'
            }
        ],
        '13.44': [
            '13.44px',
            {
                lineHeight: '20.832px',
                letterSpacing: '-0.1344px'
            }
        ]
    },
    spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '8': '32px',
        '10': '40px'
    },
    transitionDuration: {
        '150': '0.15s',
        '300': '0.3s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.4, 0, 0.2, 1)'
    },
    container: {
        center: true,
        padding: '160px'
    },
    maxWidth: {
        container: '1280px'
    }
},
  },
};
