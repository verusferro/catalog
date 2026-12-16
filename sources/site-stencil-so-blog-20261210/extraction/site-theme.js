// React Theme — extracted from https://stencil.so/blog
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
    neutral500: string;
 *   };
 *   fonts: {
    body: string;
    mono: string;
 *   };
 *   fontSizes: {
    '10': string;
    '11': string;
    '13': string;
    '15': string;
    '16': string;
    '52': string;
 *   };
 *   space: {
    '4': string;
    '12': string;
    '16': string;
    '24': string;
    '32': string;
 *   };
 *   radii: {

 *   };
 *   shadows: {
    none: string;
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
    "primary": "#44cfff",
    "background": "#000000",
    "foreground": "#ededed",
    "neutral50": "#ededed",
    "neutral100": "#ffffff",
    "neutral200": "#757575",
    "neutral300": "#a1a1a1",
    "neutral400": "#000000",
    "neutral500": "#0a0a0a"
  },
  "fonts": {
    "body": "'Geist', sans-serif",
    "mono": "'Ioskeley Mono Term', monospace"
  },
  "fontSizes": {
    "10": "10px",
    "11": "11px",
    "13": "13px",
    "15": "15px",
    "16": "16px",
    "52": "52px"
  },
  "space": {
    "4": "4px",
    "12": "12px",
    "16": "16px",
    "24": "24px",
    "32": "32px"
  },
  "radii": {},
  "shadows": {
    "none": "rgb(68, 207, 255) 0px 0px 0px 1px, oklab(0.800529 -0.0934209 -0.0956842 / 0.2) 0px 0px 0px 4px"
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
    "primary": {
      "main": "#44cfff",
      "light": "hsl(195, 100%, 78%)",
      "dark": "hsl(195, 100%, 48%)"
    },
    "background": {
      "default": "#000000",
      "paper": "#0a0a0a"
    },
    "text": {
      "primary": "#ededed",
      "secondary": "#a1a1a1"
    }
  },
  "typography": {
    "fontFamily": "'Geist', sans-serif",
    "h1": {
      "fontSize": "52px",
      "fontWeight": "600",
      "lineHeight": "54.08px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "normal"
    },
    "body2": {
      "fontSize": "10px",
      "fontWeight": "400",
      "lineHeight": "16px"
    }
  },
  "shape": {},
  "shadows": [
    "rgb(68, 207, 255) 0px 0px 0px 1px, oklab(0.800529 -0.0934209 -0.0956842 / 0.2) 0px 0px 0px 4px"
  ]
};

export default theme;
