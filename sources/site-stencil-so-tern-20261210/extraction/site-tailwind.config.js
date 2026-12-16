/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(199, 75%, 97%)',
            '100': 'hsl(199, 75%, 94%)',
            '200': 'hsl(199, 75%, 86%)',
            '300': 'hsl(199, 75%, 76%)',
            '400': 'hsl(199, 75%, 64%)',
            '500': 'hsl(199, 75%, 50%)',
            '600': 'hsl(199, 75%, 40%)',
            '700': 'hsl(199, 75%, 32%)',
            '800': 'hsl(199, 75%, 24%)',
            '900': 'hsl(199, 75%, 16%)',
            '950': 'hsl(199, 75%, 10%)',
            DEFAULT: '#1f9fdc'
        },
        'neutral-50': '#c8cad0',
        'neutral-100': '#979ca7',
        'neutral-200': '#f5f6f8',
        'neutral-300': '#e5e5e7',
        'neutral-400': '#ffffff',
        'neutral-500': '#5f646e',
        'neutral-600': '#7b818e',
        'neutral-700': '#b3b8c3',
        'neutral-800': '#abacb0',
        'neutral-900': '#151820',
        background: '#000000',
        foreground: '#f5f6f8'
    },
    fontFamily: {
        sans: [
            'Geist',
            'sans-serif'
        ],
        font1: [
            'Instrument Sans',
            'sans-serif'
        ],
        mono: [
            'Ioskeley Mono Term',
            'sans-serif'
        ]
    },
    fontSize: {
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '18': [
            '18px',
            {
                lineHeight: '28.8px',
                letterSpacing: '-0.36px'
            }
        ],
        '19': [
            '19px',
            {
                lineHeight: '30.4px',
                letterSpacing: '-0.38px'
            }
        ],
        '22': [
            '22px',
            {
                lineHeight: '35.2px',
                letterSpacing: '-0.22px'
            }
        ],
        '112': [
            '112px',
            {
                lineHeight: '100.8px',
                letterSpacing: '-5.04px'
            }
        ],
        '80.64': [
            '80.64px',
            {
                lineHeight: '78.2208px',
                letterSpacing: '-4.032px'
            }
        ],
        '42.24': [
            '42.24px',
            {
                lineHeight: '44.7744px',
                letterSpacing: '-1.4784px'
            }
        ],
        '30.08': [
            '30.08px',
            {
                lineHeight: '29.4784px',
                letterSpacing: '-1.504px'
            }
        ],
        '28.672': [
            '28.672px',
            {
                lineHeight: '34.4064px',
                letterSpacing: '-0.57344px'
            }
        ],
        '25.6': [
            '25.6px',
            {
                lineHeight: '40.96px'
            }
        ],
        '24.32': [
            '24.32px',
            {
                lineHeight: '38.912px',
                letterSpacing: '-0.4864px'
            }
        ],
        '19.84': [
            '19.84px',
            {
                lineHeight: '31.744px'
            }
        ],
        '18.56': [
            '18.56px',
            {
                lineHeight: '25.056px'
            }
        ],
        '17.4899': [
            '17.4899px',
            {
                lineHeight: '22.7369px'
            }
        ],
        '16.896': [
            '16.896px',
            {
                lineHeight: '21.9648px',
                letterSpacing: '-0.270336px'
            }
        ]
    },
    spacing: {
        '0': '2px',
        '1': '3px',
        '2': '4px',
        '3': '5px',
        '4': '6px',
        '5': '7px',
        '6': '8px',
        '7': '9px',
        '8': '10px',
        '9': '11px',
        '10': '12px',
        '11': '13px',
        '12': '14px',
        '13': '15px',
        '14': '17px',
        '15': '18px'
    },
    borderRadius: {
        xs: '1px',
        sm: '4px',
        md: '10px',
        lg: '13px',
        xl: '22px',
        full: '12787px'
    },
    boxShadow: {
        xs: 'rgba(0, 0, 0, 0.55) 0px 0.768px 0px 0px',
        sm: 'rgba(255, 255, 255, 0.6) 0px 0px 6.4px 0px',
        md: 'rgba(0, 0, 0, 0.45) 0px 3.84px 12.8px 0px',
        lg: 'rgba(255, 255, 255, 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.8) 0px 9.26476px 18.5295px -6.94857px',
        xl: 'rgba(52, 228, 201, 0.35) 0px 0px 0px 1px, rgba(0, 0, 0, 0.8) 0px 11.264px 28.16px -8.448px',
        '2xl': 'rgba(255, 255, 255, 0.14) 0px 0px 0px 1px, rgba(0, 0, 0, 0.9) 0px 19.0171px 41.2038px -12.6781px',
        '3xl': 'rgba(255, 255, 255, 0.16) 0px 0px 0px 1px, rgba(0, 0, 0, 0.85) 0px 26.6667px 53.3333px -16px'
    },
    screens: {
        xl: '1265px'
    },
    transitionDuration: {
        '60': '0.06s',
        '70': '0.07s',
        '90': '0.09s',
        '100': '0.1s',
        '110': '0.11s',
        '120': '0.12s',
        '140': '0.14s',
        '150': '0.15s',
        '155': '0.155s',
        '160': '0.16s',
        '180': '0.18s',
        '200': '0.2s',
        '220': '0.22s',
        '240': '0.24s',
        '250': '0.25s',
        '260': '0.26s',
        '280': '0.28s',
        '300': '0.3s',
        '320': '0.32s',
        '345': '0.345s',
        '360': '0.36s',
        '380': '0.38s',
        '400': '0.4s',
        '420': '0.42s',
        '440': '0.44s',
        '450': '0.45s',
        '480': '0.48s',
        '500': '0.5s',
        '520': '0.52s',
        '535': '0.535s',
        '560': '0.56s',
        '563': '0.563s',
        '600': '0.6s',
        '640': '0.64s',
        '700': '0.7s',
        '800': '0.8s',
        '880': '0.88s',
        '887': '0.887s',
        '900': '0.9s',
        '950': '0.95s',
        '1100': '1.1s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.22, 1, 0.36, 1)',
        linear: 'linear'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '860px'
    }
},
  },
};
