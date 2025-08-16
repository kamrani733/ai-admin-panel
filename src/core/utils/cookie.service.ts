"use client";

export const setAuthToken = (token: string, refreshToken: string, superAdmin: boolean) => {
  // Remove secure flag for development
  const isDevelopment = process.env.NODE_ENV === 'development';
  const secureFlag = isDevelopment ? '' : '; secure';
  
  document.cookie = `auth-token=${token}; path=/; samesite=strict${secureFlag}; max-age=${
    7 * 24 * 60 * 60
  }`; // 7 days
  document.cookie = `refresh-token=${refreshToken}; path=/; samesite=strict${secureFlag}; max-age=${30 * 24 * 60 * 60}`;
  document.cookie = `super-admin=${superAdmin}; path=/; samesite=strict${secureFlag}; max-age=${7 * 24 * 60 * 60}`;
};

export const getAuthToken = (): string | null => {
  if (typeof document === "undefined") return null;

  const cookies = document.cookie.split(";");
  const authCookie = cookies.find((cookie) =>
    cookie.trim().startsWith("auth-token=")
  );

  if (authCookie) {
    return authCookie.split("=")[1];
  }

  return null;
};

export const getRefreshToken = (): string | null => {
  if (typeof document === "undefined") return null;
  const cookies = document.cookie.split(";");
  const match = cookies.find((c) => c.trim().startsWith("refresh-token="));
  return match ? match.split("=")[1] : null;
};

export const getSuperAdmin = (): boolean => {
  if (typeof document === "undefined") return false;

  const cookies = document.cookie.split(";");
  const superAdminCookie = cookies.find((cookie) =>
    cookie.trim().startsWith("super-admin=")
  );

  if (superAdminCookie) {
    return superAdminCookie.split("=")[1] === "true";
  }

  return false;
};

export const removeAuthToken = () => {
  document.cookie =
    "auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
  document.cookie =
    "refresh-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
  document.cookie =
    "super-admin=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
};

export const isAuthenticated = (): boolean => {
  return !!getAuthToken();
};
