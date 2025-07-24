export interface SignupRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SendCodeRequest {
  email: string;
  action: 'login';
}

export interface VerifyCodeRequest {
  email: string;
  code: string;
}

export interface SocialLoginRequest {
  token: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data: T;
  message: string;
  code: number;
}

export interface AuthResponseData {
  token: string;
  user: User;
}

export interface ApiError {
  success: false;
  data: null;
  message: string;
  code: 401 | 404 | 417 | 423 | 500;
}