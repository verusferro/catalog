// React Theme — extracted from https://stencil.so/tern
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
    neutral600: string;
    neutral700: string;
    neutral800: string;
    neutral900: string;
 *   };
 *   fonts: {
    body: string;
    mono: string;
 *   };
 *   fontSizes: {
    '18': string;
    '19': string;
    '22': string;
    '112': string;
    '80.64': string;
    '42.24': string;
    '30.08': string;
    '28.672': string;
    '25.6': string;
    '24.32': string;
    '19.84': string;
    '18.56': string;
 *   };
 *   space: {
    '2': string;
    '3': string;
    '4': string;
    '5': string;
    '6': string;
    '7': string;
    '8': string;
    '9': string;
    '10': string;
    '11': string;
    '12': string;
    '13': string;
    '14': string;
    '15': string;
    '17': string;
    '18': string;
 *   };
 *   radii: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    full: string;
 *   };
 *   shadows: {
    none: string;
    xs: string;
    sm: string;
    md: string;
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
    "primary": "#1f9fdc",
    "background": "#000000",
    "foreground": "#f5f6f8",
    "neutral50": "#c8cad0",
    "neutral100": "#979ca7",
    "neutral200": "#f5f6f8",
    "neutral300": "#e5e5e7",
    "neutral400": "#ffffff",
    "neutral500": "#5f646e",
    "neutral600": "#7b818e",
    "neutral700": "#b3b8c3",
    "neutral800": "#abacb0",
    "neutral900": "#151820"
  },
  "fonts": {
    "body": "'Geist', sans-serif",
    "mono": "'Ioskeley Mono Term', monospace"
  },
  "fontSizes": {
    "18": "18px",
    "19": "19px",
    "22": "22px",
    "112": "112px",
    "80.64": "80.64px",
    "42.24": "42.24px",
    "30.08": "30.08px",
    "28.672": "28.672px",
    "25.6": "25.6px",
    "24.32": "24.32px",
    "19.84": "19.84px",
    "18.56": "18.56px"
  },
  "space": {
    "2": "2px",
    "3": "3px",
    "4": "4px",
    "5": "5px",
    "6": "6px",
    "7": "7px",
    "8": "8px",
    "9": "9px",
    "10": "10px",
    "11": "11px",
    "12": "12px",
    "13": "13px",
    "14": "14px",
    "15": "15px",
    "17": "17px",
    "18": "18px"
  },
  "radii": {
    "xs": "1px",
    "sm": "4px",
    "md": "10px",
    "lg": "13px",
    "xl": "22px",
    "full": "12787px"
  },
  "shadows": {
    "none": "rgb(0, 180, 255) 0px 0px 0px 1.536px inset, color(srgb 0 0.705882 1 / 0.16) 0px 0px 0px 3.2px",
    "xs": "rgb(27, 166, 224) 1.84648px 0px 0px 0px inset",
    "sm": "rgb(0, 180, 255) 0px 0px 8px 0px",
    "md": "rgba(255, 255, 255, 0.16) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0.7) 0px 5.33333px 10.6667px -4.26667px",
    "lg": "color(srgb 0.898039 0.898039 0.905882 / 0.1) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0.6) 0px 7.68px 20.48px -7.68px",
    "xl": "rgba(255, 255, 255, 0.09) 0px 0px 0px 1px, rgba(255, 255, 255, 0.06) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.9) 0px 38.4px 89.6px -19.2px"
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
      "main": "#1f9fdc",
      "light": "hsl(199, 75%, 64%)",
      "dark": "hsl(199, 75%, 34%)"
    },
    "background": {
      "default": "#000000",
      "paper": "#0b0e16"
    },
    "text": {
      "primary": "#f5f6f8",
      "secondary": "#c8cad0"
    }
  },
  "typography": {
    "fontFamily": "'Geist', sans-serif",
    "h1": {
      "fontSize": "42.24px",
      "fontWeight": "500",
      "lineHeight": "44.7744px"
    },
    "h2": {
      "fontSize": "25.6px",
      "fontWeight": "400",
      "lineHeight": "40.96px"
    }
  },
  "shape": {
    "borderRadius": 7
  },
  "shadows": [
    "rgba(0, 0, 0, 0) 0px 0px 0px 6.6px",
    "rgba(0, 0, 0, 0.25) 0px 0px 0px 0.768px inset",
    "rgba(27, 166, 224, 0.5) 0px 0px 0px 1px inset",
    "rgba(255, 255, 255, 0.05) 0px 0px 0px 1px inset",
    "rgba(255, 255, 255, 0.09) 0px 0px 0px 1px inset"
  ]
};

export default theme;
