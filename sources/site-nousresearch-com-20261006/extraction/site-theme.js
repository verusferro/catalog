// React Theme — extracted from https://web.archive.org/web/20261006195825if_/https://nousresearch.com/
// Compatible with: Chakra UI, Stitches, Vanilla Extract, or any CSS-in-JS

/**
 * TypeScript type definition for this theme:
 *
 * interface Theme {
 *   colors: {
    primary: string;
    secondary: string;
    background: string;
    foreground: string;
    neutral50: string;
    neutral100: string;
    neutral200: string;
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '12': string;
    '13': string;
    '14': string;
    '15': string;
    '32': string;
    '36': string;
    '48': string;
    '72': string;
    '80': string;
    '304': string;
    '329.109': string;
    '290.711': string;
 *   };
 *   space: {
    '4': string;
    '5': string;
    '6': string;
    '7': string;
    '8': string;
    '10': string;
    '12': string;
    '13': string;
    '16': string;
    '18': string;
    '20': string;
    '35': string;
    '40': string;
    '55': string;
    '60': string;
    '77': string;
 *   };
 *   radii: {
    xs: string;
    sm: string;
    full: string;
 *   };
 *   shadows: {
    xs: string;
    xl: string;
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
    "primary": "#0000f2",
    "secondary": "#000091",
    "background": "#0000f2",
    "foreground": "#0000f2",
    "neutral50": "#f2f2f2",
    "neutral100": "#000000",
    "neutral200": "#ffffff"
  },
  "fonts": {
    "body": "'Rules Condensed', sans-serif"
  },
  "fontSizes": {
    "12": "12px",
    "13": "13px",
    "14": "14px",
    "15": "15px",
    "32": "32px",
    "36": "36px",
    "48": "48px",
    "72": "72px",
    "80": "80px",
    "304": "304px",
    "329.109": "329.109px",
    "290.711": "290.711px"
  },
  "space": {
    "4": "4px",
    "5": "5px",
    "6": "6px",
    "7": "7px",
    "8": "8px",
    "10": "10px",
    "12": "12px",
    "13": "13px",
    "16": "16px",
    "18": "18px",
    "20": "20px",
    "35": "35px",
    "40": "40px",
    "55": "55px",
    "60": "60px",
    "77": "77px"
  },
  "radii": {
    "xs": "2px",
    "sm": "5px",
    "full": "50px"
  },
  "shadows": {
    "xs": "color(srgb 0 0 0.568627 / 0.12) 0px 1px 0px 0px, color(srgb 0 0 0.568627 / 0.07) 0px 1px 2px 0px",
    "xl": "rgba(0, 0, 0, 0.15) 0px 0px 50px 0px"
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
      "main": "#0000f2",
      "light": "hsl(240, 100%, 62%)",
      "dark": "hsl(240, 100%, 32%)"
    },
    "secondary": {
      "main": "#000091",
      "light": "hsl(240, 100%, 43%)",
      "dark": "hsl(240, 100%, 13%)"
    },
    "background": {
      "default": "#0000f2",
      "paper": "#f5f5f5"
    },
    "text": {
      "primary": "#0000f2",
      "secondary": "#f5f5f5"
    }
  },
  "typography": {
    "fontFamily": "'Rules Condensed', sans-serif",
    "h1": {
      "fontSize": "48px",
      "fontWeight": "400",
      "lineHeight": "52.8px"
    }
  },
  "shape": {
    "borderRadius": 2
  },
  "shadows": [
    "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, color(srgb 0 0 0.94902 / 0.15) 0px 1px 0px 0px",
    "color(srgb 0 0 0.568627 / 0.12) 0px 1px 0px 0px, color(srgb 0 0 0.568627 / 0.07) 0px 1px 2px 0px",
    "rgba(0, 0, 0, 0.15) 0px 0px 50px 0px"
  ]
};

export default theme;
