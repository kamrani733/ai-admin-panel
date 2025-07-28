// Theme constants
export const THEME_CONFIG = {
  DEFAULT_THEME: "light",
  STORAGE_KEY: "theme",
  ATTRIBUTE: "class",
} as const;

// Size variants
export const SIZE_VARIANTS = {
  SMALL: "sm",
  MEDIUM: "md",
  LARGE: "lg",
  EXTRA_LARGE: "xl",
} as const;

// Common UI text
export const UI_TEXT = {
  LOADING: "Loading...",
  SEARCH_PLACEHOLDER: "Search ...",
  NOTIFICATIONS: "Notifications",
  TOGGLE_THEME_LIGHT: "Switch to Light Mode",
  TOGGLE_THEME_DARK: "Switch to Dark Mode",
  TOGGLE_THEME_DEFAULT: "Toggle Theme",
} as const;

// Icon sizes
export const ICON_SIZES = {
  sm: "w-4 h-4",
  md: "w-5 h-5",
  lg: "w-6 h-6",
  xl: "w-7 h-7",
} as const;

// Breadcrumb configuration
export const BREADCRUMB_CONFIG = {
  DEFAULT_HOME_HREF: "/dashboard",
  SHOW_HOME_DEFAULT: true,
  SIZE_STYLES: {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  },
  ICON_SIZES: {
    sm: "w-5 h-5",
    md: "w-6 h-6",
    lg: "w-7 h-7",
  },
  PADDING_STYLES: {
    sm: "px-2 py-1",
    md: "px-3 py-1.5",
    lg: "px-4 py-2",
  },
} as const;