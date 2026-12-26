// The same names as theme.scss, for styles written inside a component. Every value points at theme.scss,
// so change values there, never here.
export const theme = {
  colors: {
    // Primary colors
    primary: {
      light: "var(--color-primary-light)",
      main: "var(--color-primary-main)",
      dark: "var(--color-primary-dark)",
      text: "var(--color-primary-text)",
      textDark: "var(--color-primary-text-dark)",
    },
    // Background gradients
    gradients: {
      primary: "var(--gradient-primary)",
      card: "var(--gradient-card)",
      button: "var(--gradient-button)",
    },
    // Overlay and effects
    effects: {
      sparkleLight: "var(--color-sparkle-light)",
      sparkleDark: "var(--color-sparkle-dark)",
      cardShadow: "var(--color-card-shadow)",
      buttonShadow: "var(--color-button-shadow)",
    },
  },
  spacing: {
    xs: "var(--spacing-xs)",
    sm: "var(--spacing-sm)",
    md: "var(--spacing-md)",
    lg: "var(--spacing-lg)",
    xl: "var(--spacing-xl)",
    xxl: "var(--spacing-xxl)",
  },
  borderRadius: {
    sm: "var(--border-radius-sm)",
    md: "var(--border-radius-md)",
    lg: "var(--border-radius-lg)",
  },
  typography: {
    fontSizes: {
      xs: "var(--font-size-xs)",
      sm: "var(--font-size-sm)",
      md: "var(--font-size-md)",
      lg: "var(--font-size-lg)",
      xl: "var(--font-size-xl)",
    },
    fontWeights: {
      normal: "var(--font-weight-normal)",
      medium: "var(--font-weight-medium)",
      semibold: "var(--font-weight-semibold)",
      bold: "var(--font-weight-bold)",
    },
    lineHeights: {
      normal: "var(--line-height-normal)",
      relaxed: "var(--line-height-relaxed)",
      loose: "var(--line-height-loose)",
    },
  },
  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
  },
  animations: {
    transition: {
      fast: "0.2s ease",
      normal: "0.3s ease",
      slow: "0.6s ease",
    },
    keyframes: {
      fadeIn: {
        from: {
          opacity: 0,
          transform: "translateY(20px)",
        },
        to: {
          opacity: 1,
          transform: "translateY(0)",
        },
      },
      sparkleMove: {
        "0%": {
          transform: "translate(0, 0) rotate(0deg)",
        },
        "100%": {
          transform: "translate(-50%, -50%) rotate(360deg)",
        },
      },
    },
  },
  components: {
    card: {
      padding: {
        default: "2rem",
        mobile: "1.5rem",
      },
      shadow: "0 4px 20px",
      hoverShadow: "0 8px 32px",
    },
    button: {
      padding: {
        default: "var(--button-padding-default)",
        large: "var(--button-padding-large)",
      },
      fontSize: {
        default: "var(--button-font-size-default)",
        large: "var(--button-font-size-large)",
      },
    },
  },
} as const;

// Type for the theme
export type Theme = typeof theme;

type DeepPartialRecord = { [key: string]: DeepPartialRecord | string };

// Helper functions for using the theme
export const getColor = (path: string): string => {
  const keys = path.split(".");
  let current: DeepPartialRecord = theme.colors as DeepPartialRecord;

  for (const key of keys) {
    if (current && typeof current === "object" && key in current) {
      const value = current[key];
      if (typeof value === "string") return value;
      current = value as DeepPartialRecord;
    } else {
      return "";
    }
  }

  return "";
};

export const getSpacing = (size: keyof Theme["spacing"]) => {
  return theme.spacing[size];
};

export const getBreakpoint = (size: keyof Theme["breakpoints"]) => {
  return theme.breakpoints[size];
};

// CSS helper functions
export const cssVar = (name: string) => `var(--${name})`;

// Export commonly used style combinations
export const commonStyles = {
  cardBase: {
    background: theme.colors.gradients.card,
    borderRadius: theme.borderRadius.lg,
    boxShadow: `${theme.components.card.shadow} ${theme.colors.effects.cardShadow}`,
    border: "none",
    transition: theme.animations.transition.normal,
  },
  buttonBase: {
    background: theme.colors.gradients.button,
    border: "none",
    borderRadius: theme.borderRadius.md,
    padding: theme.components.button.padding.default,
    fontSize: theme.components.button.fontSize.default,
    transition: theme.animations.transition.normal,
  },
  gradientText: {
    background: theme.colors.gradients.button,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
};
