/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        'neutral-50': '#000000',
        'neutral-100': '#ffffff',
        'neutral-200': '#333333',
        'neutral-300': '#97785a',
        'neutral-400': '#999999',
        'neutral-500': '#aaaaaa',
        'neutral-600': '#eeeeee',
        'neutral-700': '#cccccc',
        background: '#f9f9f9',
        foreground: '#ffffff'
    },
    fontFamily: {
        sans: [
            'Noto Sans JP',
            'sans-serif'
        ]
    },
    fontSize: {
        '10': [
            '10px',
            {
                lineHeight: '14px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '16.8px'
            }
        ],
        '13': [
            '13px',
            {
                lineHeight: '18.2px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '19.6px'
            }
        ],
        '15': [
            '15px',
            {
                lineHeight: '21px',
                letterSpacing: '1.5px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: '18.4px'
            }
        ],
        '18': [
            '18px',
            {
                lineHeight: '25.2px',
                letterSpacing: '0.36px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '28px'
            }
        ],
        '50': [
            '50px',
            {
                lineHeight: '72.5px'
            }
        ],
        '9.6': [
            '9.6px',
            {
                lineHeight: '28px'
            }
        ]
    },
    spacing: {
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '8': '32px',
        '15': '60px',
        '21': '84px',
        '25': '100px'
    },
    borderRadius: {
        md: '10px',
        lg: '16px',
        xl: '24px',
        full: '999px'
    },
    boxShadow: {
        xs: 'rgba(0, 0, 0, 0.1) 0px 2px 6px 0px',
        sm: 'rgba(0, 0, 0, 0.1) 0px 6px 16px 0px'
    },
    screens: {
        md: '768px'
    },
    transitionDuration: {
        '10': '0.01s',
        '160': '0.16s',
        '200': '0.2s',
        '400': '0.4s',
        '500': '0.5s',
        '550': '0.55s',
        '600': '0.6s',
        '650': '0.65s',
        '840': '0.84s',
        '850': '0.85s',
        '1150': '1.15s',
        '2600': '2.6s'
    },
    transitionTimingFunction: {
        default: 'ease',
        custom: 'cubic-bezier(0, 0.15, 0.25, 0.99)'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '740px'
    }
},
  },
};
