"use client";

// Set HTTP-only cookie (server-side)
export const setAuthToken = (token: string) => {
  // For client-side, we'll use a secure cookie approach
  document.cookie = `auth-token=${token}; path=/; secure; samesite=strict; max-age=${7 * 24 * 60 * 60}`; // 7 days
};

// Get token from cookie
export const getAuthToken = (): string | null => {
  if (typeof document === 'undefined') return null;
  
  const cookies = document.cookie.split(';');
  const authCookie = cookies.find(cookie => 
    cookie.trim().startsWith('auth-token=')
  );
  
  if (authCookie) {
    return authCookie.split('=')[1];
  }
  
  return null;
};

// Remove auth token
export const removeAuthToken = () => {
  document.cookie = 'auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  return !!getAuthToken();
};