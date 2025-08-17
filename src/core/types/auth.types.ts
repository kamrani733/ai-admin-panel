import { APIResponse } from './common.types';

export interface LoginData {
  accessToken: string;
  refreshToken: string;
  newUser: boolean;
  superAdmin: boolean;
}

export type LoginResponse = APIResponse<LoginData>;

export interface LoginRequest {
  username: string;
  password: string;
}

export interface UseLoginOptions {
  onSuccess?: (data: LoginResponse) => void;
  onError?: (error: Error) => void;
  redirectTo?: string;
}
