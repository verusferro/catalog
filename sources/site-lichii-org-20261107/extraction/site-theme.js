// React Theme — extracted from https://web.archive.org/web/20261107172650if_/https://lichii.org/
// Compatible with: Chakra UI, Stitches, Vanilla Extract, or any CSS-in-JS

/**
 * TypeScript type definition for this theme:
 *
 * interface Theme {
 *   colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
    neutral50: string;
    neutral100: string;
 *   };
 *   fonts: {
    body: string;
    mono: string;
 *   };
 *   fontSizes: {
    '15': string;
    '16': string;
    '17': string;
    '18': string;
    '84.48': string;
    '69.12': string;
    '33.28': string;
    '20.48': string;
    '19.2': string;
    '14.62': string;
    '12.75': string;
 *   };
 *   space: {
    '2': string;
    '6': string;
    '7': string;
    '8': string;
    '10': string;
    '11': string;
    '14': string;
    '16': string;
    '17': string;
    '18': string;
    '20': string;
    '26': string;
    '50': string;
    '51': string;
    '64': string;
    '77': string;
 *   };
 *   radii: {
    lg: string;
    xl: string;
    full: string;
 *   };
 *   shadows: {
    none: string;
    sm: string;
    lg: string;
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
    "primary": "#d6004e",
    "secondary": "#43001d",
    "accent": "#e8ef00",
    "background": "#fff4ec",
    "foreground": "#d6004e",
    "neutral50": "#ffffff",
    "neutral100": "#000000"
  },
  "fonts": {
    "body": "'Figtree Variable', sans-serif",
    "mono": "'JetBrains Mono Variable', monospace"
  },
  "fontSizes": {
    "15": "15px",
    "16": "16px",
    "17": "17px",
    "18": "18px",
    "84.48": "84.48px",
    "69.12": "69.12px",
    "33.28": "33.28px",
    "20.48": "20.48px",
    "19.2": "19.2px",
    "14.62": "14.62px",
    "12.75": "12.75px"
  },
  "space": {
    "2": "2px",
    "6": "6px",
    "7": "7px",
    "8": "8px",
    "10": "10px",
    "11": "11px",
    "14": "14px",
    "16": "16px",
    "17": "17px",
    "18": "18px",
    "20": "20px",
    "26": "26px",
    "50": "50px",
    "51": "51px",
    "64": "64px",
    "77": "77px"
  },
  "radii": {
    "lg": "16px",
    "xl": "24px",
    "full": "999px"
  },
  "shadows": {
    "none": "rgb(255, 205, 188) 0px 0px 0px 1px",
    "sm": "rgba(67, 0, 29, 0.45) 0px 6px 0px 1px",
    "lg": "rgba(67, 0, 29, 0.2) 0px 8px 16px 0px",
    "xl": "rgba(67, 0, 29, 0.28) 0px 16px 40px 0px"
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
      "main": "#d6004e",
      "light": "hsl(338, 100%, 57%)",
      "dark": "hsl(338, 100%, 27%)"
    },
    "secondary": {
      "main": "#43001d",
      "light": "hsl(334, 100%, 28%)",
      "dark": "hsl(334, 100%, 10%)"
    },
    "background": {
      "default": "#fff4ec",
      "paper": "#ffeadd"
    },
    "text": {
      "primary": "#d6004e",
      "secondary": "#43001d"
    }
  },
  "typography": {
    "fontFamily": "'Figtree Variable', sans-serif",
    "h1": {
      "fontSize": "33.28px",
      "fontWeight": "400",
      "lineHeight": "35.9424px"
    },
    "h3": {
      "fontSize": "20.48px",
      "fontWeight": "800",
      "lineHeight": "28px"
    },
    "body1": {
      "fontSize": "18px",
      "fontWeight": "800",
      "lineHeight": "20.7px"
    }
  },
  "shape": {
    "borderRadius": 11
  },
  "shadows": [
    "rgb(255, 205, 188) 0px 0px 0px 1px",
    "rgb(255, 205, 188) 0px 0px 0px 1px, rgb(140, 0, 55) 0px 6px 0px 1px",
    "rgb(255, 205, 188) 0px 0px 0px 2px, rgb(255, 205, 188) 0px 6px 0px 2px",
    "rgba(67, 0, 29, 0.45) 0px 6px 0px 1px",
    "rgba(67, 0, 29, 0.2) 0px 8px 16px 0px"
  ]
};

export default theme;
