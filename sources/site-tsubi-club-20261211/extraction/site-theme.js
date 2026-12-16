// React Theme — extracted from https://tsubi.club/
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
 *   };
 *   fonts: {
    heading: string;
    body: string;
    mono: string;
 *   };
 *   fontSizes: {
    '10': string;
    '36': string;
    '28.8': string;
    '16.848': string;
    '14.4': string;
    '13.3333': string;
    '12.96': string;
    '11.52': string;
 *   };
 *   space: {
    '4': string;
    '8': string;
    '12': string;
    '20': string;
    '24': string;
 *   };
 *   radii: {
    sm: string;
    full: string;
 *   };
 *   shadows: {
    xs: string;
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
    "primary": "#a1c8bc",
    "background": "#a1c8bc",
    "foreground": "#ffffff",
    "neutral50": "#ffffff",
    "neutral100": "#000000",
    "neutral200": "#b1b1b1"
  },
  "fonts": {
    "heading": "'Archivo', sans-serif",
    "body": "'font_biz_ud_mincho', sans-serif",
    "mono": "'font_mono', monospace"
  },
  "fontSizes": {
    "10": "10px",
    "36": "36px",
    "28.8": "28.8px",
    "16.848": "16.848px",
    "14.4": "14.4px",
    "13.3333": "13.3333px",
    "12.96": "12.96px",
    "11.52": "11.52px"
  },
  "space": {
    "4": "4px",
    "8": "8px",
    "12": "12px",
    "20": "20px",
    "24": "24px"
  },
  "radii": {
    "sm": "3px",
    "full": "50px"
  },
  "shadows": {
    "xs": "rgba(255, 255, 255, 0.5) 2px 2px 0px 0px"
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
      "main": "#a1c8bc",
      "light": "hsl(162, 26%, 86%)",
      "dark": "hsl(162, 26%, 56%)"
    },
    "background": {
      "default": "#a1c8bc",
      "paper": "#a1c8bc"
    },
    "text": {
      "primary": "#ffffff",
      "secondary": "#000000"
    }
  },
  "typography": {
    "fontFamily": "'font_biz_ud_mincho', sans-serif",
    "h1": {
      "fontSize": "36px",
      "fontWeight": "100",
      "lineHeight": "normal",
      "fontFamily": "'Archivo', sans-serif"
    },
    "h2": {
      "fontSize": "28.8px",
      "fontWeight": "700",
      "lineHeight": "normal",
      "fontFamily": "'Archivo', sans-serif"
    },
    "body1": {
      "fontSize": "16.848px",
      "fontWeight": "300",
      "lineHeight": "normal"
    },
    "body2": {
      "fontSize": "12.96px",
      "fontWeight": "100",
      "lineHeight": "normal"
    }
  },
  "shape": {
    "borderRadius": 3
  },
  "shadows": [
    "rgb(255, 255, 255) 2px 0px 0px 0px inset",
    "rgba(255, 255, 255, 0.5) 2px 2px 0px 0px"
  ]
};

export default theme;
