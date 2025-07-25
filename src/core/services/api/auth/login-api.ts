import http from "@/core/services/interceptor/index.interceptor";
import { setItem } from "@/core/utils/storage.service";
import { ApiRoutes } from "@/core/services/api-routs";

async function Login({ email, password }: { email: string; password: string }) {
  const response = await http.post(ApiRoutes.login, {
    Email: email,
    Password: password,
  });

  if (response.data && response.data.token) {
    setItem("token", response.data.token);
  }
  return response.data;
}

async function googleLogin({ token }: { token: string }) {
  const response = await http.post(ApiRoutes.google, {
    token,
  });

  if (response.data && response.data.token) {
    setItem("token", response.data.token);
  }
  return response.data;
}

async function appleLogin({ token }: { token: string }) {
  const response = await http.post(ApiRoutes.apple, {
    token,
  });

  if (response.data && response.data.token) {
    setItem("token", response.data.token);
  }
  return response.data;
}

export { Login, googleLogin, appleLogin };
