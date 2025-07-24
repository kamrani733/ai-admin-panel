export interface User {
  id: string;
  username: string;
  firstName?: string;
  lastName?: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface SendCodeRequest {
  username: string;
  action: "login";
}

export interface VerifyCodeRequest {
  username: string;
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

export interface Plan {
  id: string;
  planId: string;
  planTitle: string;
  planDescription: string;
  expireAt: string;
  chatLimit: number;
  chatUsed: number;
  deleted: boolean;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}
