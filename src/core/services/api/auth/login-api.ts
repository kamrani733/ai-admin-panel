import http from "@/core/services/interceptor/index.interceptor";
import { setAuthToken } from "@/core/utils/cookie.service";
import { ApiRoutes } from "@/core/services/api-routs";
import { LoginRequest, LoginResponse } from "@/core/types/auth.types";

async function Login({ username, password }: LoginRequest): Promise<LoginResponse> {
  const response = await http.post<LoginResponse>(ApiRoutes.login, {
    username: username,
    password: password,
  });

  // Check if login was successful and token exists
  if (response.data && response.data.success && response.data.data.token) {
    // Store token in HTTP-only cookie
    setAuthToken(response.data.data.token);
  }
  
  return response.data;
}

export { Login };
