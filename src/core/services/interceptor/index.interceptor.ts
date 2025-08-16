import {
  getAuthToken,
  getRefreshToken,
  setAuthToken,
  removeAuthToken,
  getSuperAdmin,
} from "@/core/utils/cookie.service";
import { ApiRoutes } from "@/core/services/api-routs";
import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
// http://65.109.170.10:2021
// process.env.NEXT_PUBLIC_API_BASE_URL
const instance = axios.create({
  baseURL: API_BASE_URL,
  // headers: {
  //   "Content-Type": "application/json",
  // },
  withCredentials: false,
});

instance.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

instance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const refreshToken = getRefreshToken();
      if (!refreshToken) {
        console.warn("No refresh token available, redirecting to login");
        removeAuthToken();
        window.location.href = "/auth/login";
        return Promise.reject(error);
      }

      try {
        console.log("🔄 Attempting to refresh access token...");
        const response = await axios.post(
          `${API_BASE_URL}${ApiRoutes.refreshToken}`,
          {},
          {
            headers: {
              "x-refresh-token": refreshToken,
              "Content-Type": "application/json",
            },
          }
        );

        const newAccessToken = response.data?.data?.accessToken;
        const newRefreshToken = response.data?.data?.refreshToken
          ? response.data?.data?.refreshToken
          : refreshToken;

        if (newAccessToken && newRefreshToken) {
          console.log("✅ Token refreshed successfully");
          const currentSuperAdmin = getSuperAdmin();
          setAuthToken(newAccessToken, newRefreshToken, currentSuperAdmin);
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return instance(originalRequest);
        } else {
          throw new Error("Invalid refresh response");
        }
      } catch (refreshError) {
        console.error("❌ Refresh token failed:", refreshError);
        removeAuthToken();
        window.location.href = "/auth/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

const apiMethods = {
  get: instance.get,
  post: instance.post,
  put: instance.put,
  patch: instance.patch,
  delete: instance.delete,
};

export default apiMethods;
