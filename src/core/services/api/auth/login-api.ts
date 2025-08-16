import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";
import { LoginRequest, LoginResponse } from "@/core/types/auth.types";

async function Login({
  username,
  password,
}: LoginRequest): Promise<LoginResponse> {
  const response = await http.post<LoginResponse>(ApiRoutes.login, {
    username: username,
    password: password,
  });

  return response.data;
}

export { Login };
