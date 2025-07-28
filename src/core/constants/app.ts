// App configuration
export const APP_CONFIG = {
  BRAND_NAME: "Brand name",
  BRAND_ICON: "/faviconAI.png",
  USER_AVATAR: "/user.png",
  SIDEBAR_WIDTH: 280,
} as const;

// User information (can be moved to user context later)
export const DEFAULT_USER_INFO = {
  NAME: "Admin User",
  EMAIL: "admin@example.com",
  AVATAR: "/user.png",
} as const;

// Layout configuration
export const LAYOUT_CONFIG = {
  SIDEBAR_WIDTH: "280px",
  HEADER_HEIGHT: "64px",
  PADDING: "32px",
  MOBILE_BREAKPOINT: "lg",
} as const;