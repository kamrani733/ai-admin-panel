import axios, { AxiosError } from "axios";
import {
  LoginRequest,
  SendCodeRequest,
  VerifyCodeRequest,
  SocialLoginRequest,
  ApiResponse,
  AuthResponseData,
  ApiError,
  Plan,
} from "./type";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const login = async (
  data: LoginRequest
): Promise<ApiResponse<AuthResponseData>> => {
  try {
    const response = await api.post<ApiResponse<AuthResponseData>>(
      "/admin/auth",
      data
    );
    return response.data;
  } catch (error) {
    throw handleError(error);
  }
};

export const sendCode = async (
  data: SendCodeRequest
): Promise<ApiResponse<null>> => {
  try {
    const response = await api.post<ApiResponse<null>>("/auth/send-code", data);
    return response.data;
  } catch (error) {
    throw handleError(error);
  }
};

export const verifyCode = async (
  data: VerifyCodeRequest
): Promise<ApiResponse<AuthResponseData>> => {
  try {
    const response = await api.post<ApiResponse<AuthResponseData>>(
      "/auth/verify-code",
      data
    );
    return response.data;
  } catch (error) {
    throw handleError(error);
  }
};

export const googleLogin = async (
  data: SocialLoginRequest
): Promise<ApiResponse<AuthResponseData>> => {
  try {
    const response = await api.post<ApiResponse<AuthResponseData>>(
      "/auth/google",
      data
    );
    return response.data;
  } catch (error) {
    throw handleError(error);
  }
};

export const appleLogin = async (
  data: SocialLoginRequest
): Promise<ApiResponse<AuthResponseData>> => {
  try {
    const response = await api.post<ApiResponse<AuthResponseData>>(
      "/auth/apple",
      data
    );
    return response.data;
  } catch (error) {
    throw handleError(error);
  }
};

export const getPlans = async (): Promise<ApiResponse<Plan>> => {
  try {
    const response = await api.get<ApiResponse<Plan>>("/user/plans");
    return response.data;
  } catch (error) {
    throw handleError(error);
  }
};

const handleError = (error: unknown): ApiError => {
  if (error instanceof AxiosError && error.response) {
    const { status, data } = error.response;
    return {
      success: false,
      data: null,
      message: data.message || "An error occurred",
      code: status as ApiError["code"],
    };
  }
  return {
    success: false,
    data: null,
    message: "Unexpected error",
    code: 500,
  };
};
