/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(338, 100%, 97%)',
            '100': 'hsl(338, 100%, 94%)',
            '200': 'hsl(338, 100%, 86%)',
            '300': 'hsl(338, 100%, 76%)',
            '400': 'hsl(338, 100%, 64%)',
            '500': 'hsl(338, 100%, 50%)',
            '600': 'hsl(338, 100%, 40%)',
            '700': 'hsl(338, 100%, 32%)',
            '800': 'hsl(338, 100%, 24%)',
            '900': 'hsl(338, 100%, 16%)',
            '950': 'hsl(338, 100%, 10%)',
            DEFAULT: '#d6004e'
        },
        secondary: {
            '50': 'hsl(334, 100%, 97%)',
            '100': 'hsl(334, 100%, 94%)',
            '200': 'hsl(334, 100%, 86%)',
            '300': 'hsl(334, 100%, 76%)',
            '400': 'hsl(334, 100%, 64%)',
            '500': 'hsl(334, 100%, 50%)',
            '600': 'hsl(334, 100%, 40%)',
            '700': 'hsl(334, 100%, 32%)',
            '800': 'hsl(334, 100%, 24%)',
            '900': 'hsl(334, 100%, 16%)',
            '950': 'hsl(334, 100%, 10%)',
            DEFAULT: '#43001d'
        },
        accent: {
            '50': 'hsl(62, 100%, 97%)',
            '100': 'hsl(62, 100%, 94%)',
            '200': 'hsl(62, 100%, 86%)',
            '300': 'hsl(62, 100%, 76%)',
            '400': 'hsl(62, 100%, 64%)',
            '500': 'hsl(62, 100%, 50%)',
            '600': 'hsl(62, 100%, 40%)',
            '700': 'hsl(62, 100%, 32%)',
            '800': 'hsl(62, 100%, 24%)',
            '900': 'hsl(62, 100%, 16%)',
            '950': 'hsl(62, 100%, 10%)',
            DEFAULT: '#e8ef00'
        },
        'neutral-50': '#ffffff',
        'neutral-100': '#000000',
        background: '#fff4ec',
        foreground: '#d6004e'
    },
    fontFamily: {
        sans: [
            'Figtree Variable',
            'sans-serif'
        ],
        heading: [
            'Bagel Fat One',
            'sans-serif'
        ],
        mono: [
            'JetBrains Mono Variable',
            'sans-serif'
        ]
    },
    fontSize: {
        '15': [
            '15px',
            {
                lineHeight: '23.25px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '17': [
            '17px',
            {
                lineHeight: '26.35px'
            }
        ],
        '18': [
            '18px',
            {
                lineHeight: '20.7px'
            }
        ],
        '84.48': [
            '84.48px',
            {
                lineHeight: '86.1696px',
                letterSpacing: '0.4224px'
            }
        ],
        '69.12': [
            '69.12px',
            {
                lineHeight: '71.8848px'
            }
        ],
        '33.28': [
            '33.28px',
            {
                lineHeight: '35.9424px',
                letterSpacing: '0.3328px'
            }
        ],
        '20.48': [
            '20.48px',
            {
                lineHeight: '28px',
                letterSpacing: '-0.2048px'
            }
        ],
        '19.2': [
            '19.2px',
            {
                lineHeight: '27.84px'
            }
        ],
        '14.62': [
            '14.62px',
            {
                lineHeight: '22.661px'
            }
        ],
        '12.75': [
            '12.75px',
            {
                lineHeight: '17.2125px'
            }
        ]
    },
    spacing: {
        '0': '2px',
        '1': '6px',
        '2': '7px',
        '3': '8px',
        '4': '10px',
        '5': '11px',
        '6': '14px',
        '7': '16px',
        '8': '17px',
        '9': '18px',
        '10': '20px',
        '11': '26px',
        '12': '50px',
        '13': '51px',
        '14': '64px',
        '15': '77px'
    },
    borderRadius: {
        lg: '16px',
        xl: '24px',
        full: '999px'
    },
    boxShadow: {
        xs: 'rgb(255, 205, 188) 0px 0px 0px 2px, rgb(255, 205, 188) 0px 6px 0px 2px',
        sm: 'rgba(67, 0, 29, 0.2) 0px 8px 16px 0px',
        md: 'rgba(67, 0, 29, 0.28) 0px 16px 40px 0px'
    },
    screens: {
        lg: '1055px'
    },
    transitionDuration: {
        '150': '0.15s',
        '200': '0.2s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.16, 1, 0.3, 1)'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '100%'
    }
},
  },
};
