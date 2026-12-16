/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(240, 100%, 97%)',
            '100': 'hsl(240, 100%, 94%)',
            '200': 'hsl(240, 100%, 86%)',
            '300': 'hsl(240, 100%, 76%)',
            '400': 'hsl(240, 100%, 64%)',
            '500': 'hsl(240, 100%, 50%)',
            '600': 'hsl(240, 100%, 40%)',
            '700': 'hsl(240, 100%, 32%)',
            '800': 'hsl(240, 100%, 24%)',
            '900': 'hsl(240, 100%, 16%)',
            '950': 'hsl(240, 100%, 10%)',
            DEFAULT: '#0000f2'
        },
        secondary: {
            '50': 'hsl(240, 100%, 97%)',
            '100': 'hsl(240, 100%, 94%)',
            '200': 'hsl(240, 100%, 86%)',
            '300': 'hsl(240, 100%, 76%)',
            '400': 'hsl(240, 100%, 64%)',
            '500': 'hsl(240, 100%, 50%)',
            '600': 'hsl(240, 100%, 40%)',
            '700': 'hsl(240, 100%, 32%)',
            '800': 'hsl(240, 100%, 24%)',
            '900': 'hsl(240, 100%, 16%)',
            '950': 'hsl(240, 100%, 10%)',
            DEFAULT: '#000091'
        },
        'neutral-50': '#f2f2f2',
        'neutral-100': '#000000',
        'neutral-200': '#ffffff',
        background: '#0000f2',
        foreground: '#0000f2'
    },
    fontFamily: {
        sans: [
            'Rules Condensed',
            'sans-serif'
        ],
        heading: [
            'Rules Variable',
            'sans-serif'
        ],
        font2: [
            'Rules Gothic Compressed',
            'sans-serif'
        ],
        font3: [
            'Aeonik Fono Pro TRIAL',
            'sans-serif'
        ],
        font4: [
            'Rules Gothic Condensed',
            'sans-serif'
        ],
        font5: [
            'Rules Extended',
            'sans-serif'
        ]
    },
    fontSize: {
        '9': [
            '9px',
            {
                lineHeight: '12.6px',
                letterSpacing: '0.36px'
            }
        ],
        '10': [
            '10px',
            {
                lineHeight: '10px'
            }
        ],
        '11': [
            '11px',
            {
                lineHeight: '11px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '12px',
                letterSpacing: '0.48px'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: '19.5px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '21px'
            }
        ],
        '15': [
            '15px',
            {
                lineHeight: '21px'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '38.4px'
            }
        ],
        '36': [
            '36px',
            {
                lineHeight: '32.4px'
            }
        ],
        '48': [
            '48px',
            {
                lineHeight: '52.8px'
            }
        ],
        '72': [
            '72px',
            {
                lineHeight: '66.24px'
            }
        ],
        '80': [
            '80px',
            {
                lineHeight: '80px'
            }
        ],
        '304': [
            '304px',
            {
                lineHeight: '304px'
            }
        ],
        '329.109': [
            '329.109px',
            {
                lineHeight: '329.109px'
            }
        ],
        '290.711': [
            '290.711px',
            {
                lineHeight: '290.711px'
            }
        ]
    },
    spacing: {
        '0': '4px',
        '1': '5px',
        '2': '6px',
        '3': '7px',
        '4': '8px',
        '5': '10px',
        '6': '12px',
        '7': '13px',
        '8': '16px',
        '9': '18px',
        '10': '20px',
        '11': '35px',
        '12': '40px',
        '13': '55px',
        '14': '60px',
        '15': '77px'
    },
    borderRadius: {
        xs: '2px',
        sm: '5px',
        full: '50px'
    },
    boxShadow: {
        xs: 'rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, color(srgb 0 0 0.94902 / 0.15) 0px 1px 0px 0px',
        sm: 'color(srgb 0 0 0.568627 / 0.12) 0px 1px 0px 0px, color(srgb 0 0 0.568627 / 0.07) 0px 1px 2px 0px',
        md: 'rgba(0, 0, 0, 0.15) 0px 0px 50px 0px'
    },
    screens: {
        md: '768px',
        lg: '1055px',
        '2xl': '1600px',
        '1601px': '1601px'
    },
    transitionDuration: {
        '150': '0.15s',
        '180': '0.18s',
        '200': '0.2s',
        '300': '0.3s',
        '360': '0.36s',
        '600': '0.6s',
        '700': '0.7s',
        '1270': '1.27s',
        '2330': '2.33s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.4, 0, 0.2, 1)',
        default: 'ease'
    },
    container: {
        center: true,
        padding: '76.8px'
    },
    maxWidth: {
        container: '1233.6px'
    }
},
  },
};
