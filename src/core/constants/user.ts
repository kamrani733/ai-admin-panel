export const USER_SIGNUP_METHODS = {
  EMAIL: 1,
  GOOGLE: 2,
  APPLE: 3,
} as const;

export const USER_SIGNUP_METHOD_LABELS = {
  [USER_SIGNUP_METHODS.EMAIL]: "Email",
  [USER_SIGNUP_METHODS.GOOGLE]: "Google",
  [USER_SIGNUP_METHODS.APPLE]: "Apple",
} as const;

export const USER_FILTER_OPTIONS = {
  ACCOUNT_VERIFIED: {
    ALL: "all",
    VERIFIED: "verified",
    UNVERIFIED: "unverified",
  },
  BLOCK_STATUS: {
    ALL: "all",
    ACTIVE: "active",
    BLOCKED: "blocked",
  },
} as const;

export const USER_DEVICE_TYPES = {
  MOBILE: "mobile",
  PHONE: "phone",
  DESKTOP: "desktop",
  COMPUTER: "computer",
  TABLET: "tablet",
} as const;

export const USER_PAGINATION = {
  DEFAULT_PAGE_SIZE: 12,
  DEBOUNCE_DELAY: 500,
} as const;

export const USER_STATUS_COLORS = {
  VERIFIED: {
    bg: "bg-green-100 dark:bg-green-900",
    text: "text-green-800 dark:text-green-200",
  },
  UNVERIFIED: {
    bg: "bg-red-100 dark:bg-red-900",
    text: "text-red-800 dark:text-red-200",
  },
  BLOCKED: {
    bg: "bg-red-100 dark:bg-red-900",
    text: "text-red-800 dark:text-red-200",
  },
} as const;
