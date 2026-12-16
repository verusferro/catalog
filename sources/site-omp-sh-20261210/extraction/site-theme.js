// React Theme — extracted from https://omp.sh/
// Compatible with: Chakra UI, Stitches, Vanilla Extract, or any CSS-in-JS

/**
 * TypeScript type definition for this theme:
 *
 * interface Theme {
 *   colors: {
    primary: string;
    background: string;
    foreground: string;
    neutral50: string;
    neutral100: string;
    neutral200: string;
    neutral300: string;
    neutral400: string;
 *   };
 *   fonts: {
    body: string;
    mono: string;
 *   };
 *   fontSizes: {
    '8': string;
    '10': string;
    '11': string;
    '12': string;
    '15': string;
    '16': string;
    '17': string;
    '67.84': string;
    '17.28': string;
    '13.44': string;
 *   };
 *   space: {
    '4': string;
    '8': string;
    '12': string;
    '16': string;
    '20': string;
    '24': string;
    '32': string;
    '40': string;
 *   };
 *   radii: {

 *   };
 *   shadows: {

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
    "primary": "#f84fcc",
    "background": "#000000",
    "foreground": "#f5f5f5",
    "neutral50": "#f5f5f5",
    "neutral100": "#626368",
    "neutral200": "#c3c4c7",
    "neutral300": "#ffffff",
    "neutral400": "#09090b"
  },
  "fonts": {
    "body": "'Geist', sans-serif",
    "mono": "'JetBrains Mono', monospace"
  },
  "fontSizes": {
    "8": "8px",
    "10": "10px",
    "11": "11px",
    "12": "12px",
    "15": "15px",
    "16": "16px",
    "17": "17px",
    "67.84": "67.84px",
    "17.28": "17.28px",
    "13.44": "13.44px"
  },
  "space": {
    "4": "4px",
    "8": "8px",
    "12": "12px",
    "16": "16px",
    "20": "20px",
    "24": "24px",
    "32": "32px",
    "40": "40px"
  },
  "radii": {},
  "shadows": {},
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
    "primary": {
      "main": "#f84fcc",
      "light": "hsl(316, 92%, 79%)",
      "dark": "hsl(316, 92%, 49%)"
    },
    "background": {
      "default": "#000000",
      "paper": "#09090b"
    },
    "text": {
      "primary": "#f5f5f5",
      "secondary": "#c3c4c7"
    }
  },
  "typography": {
    "fontFamily": "'Geist', sans-serif",
    "h1": {
      "fontSize": "67.84px",
      "fontWeight": "500",
      "lineHeight": "66.4832px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "24px"
    },
    "body2": {
      "fontSize": "13.44px",
      "fontWeight": "400",
      "lineHeight": "20.832px"
    }
  },
  "shape": {},
  "shadows": []
};

export default theme;
