// React Theme — extracted from https://stencil.so/blog/the-harness-problem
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
 *   };
 *   fonts: {
    body: string;
    mono: string;
 *   };
 *   fontSizes: {
    '9': string;
    '10': string;
    '11': string;
    '12': string;
    '13': string;
    '15': string;
    '16': string;
    '28': string;
    '32': string;
    '52': string;
    '14.08': string;
    '13.3333': string;
 *   };
 *   space: {
    '4': string;
    '8': string;
    '12': string;
    '16': string;
    '24': string;
    '32': string;
    '48': string;
    '64': string;
 *   };
 *   radii: {
    md: string;
    lg: string;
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
    "neutral50": "#a1a1a1",
    "neutral100": "#757575",
    "neutral200": "#ededed",
    "neutral300": "#ffffff",
    "neutral400": "#cfd4dc",
    "neutral500": "#000000",
    "neutral600": "#0c0c0d",
    "neutral700": "#808080"
  },
  "fonts": {
    "body": "'Geist', sans-serif",
    "mono": "'Ioskeley Mono Term', monospace"
  },
  "fontSizes": {
    "9": "9px",
    "10": "10px",
    "11": "11px",
    "12": "12px",
    "13": "13px",
    "15": "15px",
    "16": "16px",
    "28": "28px",
    "32": "32px",
    "52": "52px",
    "14.08": "14.08px",
    "13.3333": "13.3333px"
  },
  "space": {
    "4": "4px",
    "8": "8px",
    "12": "12px",
    "16": "16px",
    "24": "24px",
    "32": "32px",
    "48": "48px",
    "64": "64px"
  },
  "radii": {
    "md": "6px",
    "lg": "12px"
  },
  "shadows": {
    "none": "rgba(255, 255, 255, 0.13) 0px 0px 0px 1px inset"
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
      "paper": "#0c0c0d"
    },
    "text": {
      "primary": "#ededed",
      "secondary": "#a1a1a1"
    }
  },
  "typography": {
    "fontFamily": "'Geist', sans-serif",
    "h1": {
      "fontSize": "32px",
      "fontWeight": "500",
      "lineHeight": "32px"
    },
    "h2": {
      "fontSize": "28px",
      "fontWeight": "600",
      "lineHeight": "33.6px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "normal"
    },
    "body2": {
      "fontSize": "14.08px",
      "fontWeight": "700",
      "lineHeight": "23.936px"
    }
  },
  "shape": {
    "borderRadius": 6
  },
  "shadows": [
    "rgba(255, 255, 255, 0.13) 0px 0px 0px 1px inset"
  ]
};

export default theme;
