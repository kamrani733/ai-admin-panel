import axios, { AxiosError } from 'axios';
import {
  SignupRequest,
  LoginRequest,
  SendCodeRequest,
  VerifyCodeRequest,
  SocialLoginRequest,
  ApiResponse,
  AuthResponseData,
  ApiError,
} from './type';

const API_BASE_URL = 'http://65.109.170.10:2021';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

export const signup = async (data: SignupRequest): Promise<ApiResponse<AuthResponseData>> => {
  try {
    const response = await api.post<ApiResponse<AuthResponseData>>('/auth/signup', data);
    return response.data;
  } catch (error) {
    throw handleError(error);
  }
};

export const login = async (data: LoginRequest): Promise<ApiResponse<AuthResponseData>> => {
  try {
    const response = await api.post<ApiResponse<AuthResponseData>>('/auth/login', data);
    return response.data;
  } catch (error) {
    throw handleError(error);
  }
};

export const sendCode = async (data: SendCodeRequest): Promise<ApiResponse<null>> => {
  try {
    const response = await api.post<ApiResponse<null>>('/auth/send-code', data);
    return response.data;
  } catch (error) {
    throw handleError(error);
  }
};

export const verifyCode = async (data: VerifyCodeRequest): Promise<ApiResponse<AuthResponseData>> => {
  try {
    const response = await api.post<ApiResponse<AuthResponseData>>('/auth/verify-code', data);
    return response.data;
  } catch (error) {
    throw handleError(error);
  }
};

export const googleLogin = async (data: SocialLoginRequest): Promise<ApiResponse<AuthResponseData>> => {
  try {
    const response = await api.post<ApiResponse<AuthResponseData>>('/auth/google', data);
    return response.data;
  } catch (error) {
    throw handleError(error);
  }
};

export const appleLogin = async (data: SocialLoginRequest): Promise<ApiResponse<AuthResponseData>> => {
  try {
    const response = await api.post<ApiResponse<AuthResponseData>>('/auth/apple', data);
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
      message: data.message || 'An error occurred',
      code: status as ApiError['code'],
    };
  }
  return {
    success: false,
    data: null,
    message: 'Unexpected error',
    code: 500,
  };
};