export interface LoginResponse {
  success: boolean;
  data: {
    accessToken: string;
    refreshToken: string;
    newUser: boolean;
    superAdmin: boolean;
  };
  message: string;
  code: number;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface UseLoginOptions {
  onSuccess?: (data: LoginResponse) => void;
  onError?: (error: Error) => void;
  redirectTo?: string;
}
