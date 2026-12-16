// React Theme — extracted from https://yuidot.net/
// Compatible with: Chakra UI, Stitches, Vanilla Extract, or any CSS-in-JS

/**
 * TypeScript type definition for this theme:
 *
 * interface Theme {
 *   colors: {
    background: string;
    foreground: string;
    neutral50: string;
    neutral100: string;
    neutral200: string;
    neutral300: string;
    neutral400: string;
    neutral500: string;
    neutral600: string;
    neutral700: string;
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '10': string;
    '12': string;
    '13': string;
    '14': string;
    '15': string;
    '16': string;
    '18': string;
    '20': string;
    '50': string;
    '9.6': string;
 *   };
 *   space: {
    '8': string;
    '12': string;
    '16': string;
    '20': string;
    '24': string;
    '32': string;
    '60': string;
    '84': string;
    '100': string;
 *   };
 *   radii: {
    md: string;
    lg: string;
    xl: string;
    full: string;
 *   };
 *   shadows: {
    sm: string;
    lg: string;
 *   };
 *   states: {
 *     hover: { opacity: number };
 *     focus: { opacity: number };
 *     active: { opacity: number };
 *     disabled: { opacity: number };
 *   };
 * }
 */

export const theme = {
  "colors": {
    "background": "#f9f9f9",
    "foreground": "#ffffff",
    "neutral50": "#000000",
    "neutral100": "#ffffff",
    "neutral200": "#333333",
    "neutral300": "#97785a",
    "neutral400": "#999999",
    "neutral500": "#aaaaaa",
    "neutral600": "#eeeeee",
    "neutral700": "#cccccc"
  },
  "fonts": {
    "body": "'Noto Sans JP', sans-serif"
  },
  "fontSizes": {
    "10": "10px",
    "12": "12px",
    "13": "13px",
    "14": "14px",
    "15": "15px",
    "16": "16px",
    "18": "18px",
    "20": "20px",
    "50": "50px",
    "9.6": "9.6px"
  },
  "space": {
    "8": "8px",
    "12": "12px",
    "16": "16px",
    "20": "20px",
    "24": "24px",
    "32": "32px",
    "60": "60px",
    "84": "84px",
    "100": "100px"
  },
  "radii": {
    "md": "10px",
    "lg": "16px",
    "xl": "24px",
    "full": "999px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0.2) 0px 2px 6px 0px",
    "lg": "rgba(0, 0, 0, 0.1) 0px 4px 20px 0px"
  },
  "states": {
    "hover": {
      "opacity": 0.08
    },
    "focus": {
      "opacity": 0.12
    },
    "active": {
      "opacity": 0.16
    },
    "disabled": {
      "opacity": 0.38
    }
  }
};

// MUI v5 theme
export const muiTheme = {
  "palette": {
    "background": {
      "default": "#f9f9f9",
      "paper": "#ffffff"
    },
    "text": {
      "primary": "#ffffff",
      "secondary": "#333333"
    }
  },
  "typography": {
    "fontFamily": "'Noto Sans JP', sans-serif",
    "h1": {
      "fontSize": "50px",
      "fontWeight": "800",
      "lineHeight": "72.5px"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "700",
      "lineHeight": "28px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "800",
      "lineHeight": "18.4px"
    },
    "body2": {
      "fontSize": "14px",
      "fontWeight": "400",
      "lineHeight": "19.6px"
    }
  },
  "shape": {
    "borderRadius": 10
  },
  "shadows": [
    "rgba(0, 0, 0, 0.1) 0px 2px 6px 0px",
    "rgba(0, 0, 0, 0.2) 0px 2px 6px 0px",
    "rgba(0, 0, 0, 0.1) 0px 6px 16px 0px",
    "rgba(0, 0, 0, 0.1) 0px 4px 20px 0px"
  ]
};

export default theme;
