import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";
import { removeAuthToken, getAuthToken } from "@/core/utils/cookie.service";

export async function Logout(): Promise<boolean> {
  const token = getAuthToken();
  if (!token) {
    removeAuthToken();
    return true;
  }

  try {
    await http.post(
      ApiRoutes.logout,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  } catch (error) {
    console.warn("🔁 Logout request failed:", error);
  }

  removeAuthToken();
  return true;
}
