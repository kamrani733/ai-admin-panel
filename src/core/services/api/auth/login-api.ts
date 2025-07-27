import http from "@/core/services/interceptor/index.interceptor";
import { setItem } from "@/core/utils/storage.service";
import { ApiRoutes } from "@/core/services/api-routs";

async function Login({ username, password }: { username: string; password: string }) {
  const response = await http.post(ApiRoutes.login, {
    username: username,
    password: password,
  });

  // Log response for debugging
  console.log("Login API Response:", response.data);
  console.log("Full Response Object:", response);

  if (response.data && response.data.token) {
    setItem("token", response.data.token);
  }
  return response.data;
}

export { Login };
