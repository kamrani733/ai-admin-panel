import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";
import { setAuthToken, getRefreshToken, getSuperAdmin } from "@/core/utils/cookie.service";

export async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return null;

  try {
    const response = await http.post(
      ApiRoutes.refreshToken,
      {},
      {
        headers: {
          "x-refresh-token": refreshToken,
        },
      }
    );

    const accessToken = response.data?.data?.accessToken;
    const newRefreshToken = response.data?.data?.refreshToken
      ? response.data?.data?.refreshToken
      : refreshToken;

    if (accessToken && newRefreshToken) {
      const currentSuperAdmin = getSuperAdmin();
      setAuthToken(accessToken, newRefreshToken, currentSuperAdmin);
      return accessToken;
    }

    return null;
  } catch (err) {
    console.error("Refresh token failed:", err);
    return null;
  }
}
