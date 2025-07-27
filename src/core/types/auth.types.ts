export interface LoginResponse {
  success: boolean;
  data: {
    token: string;
    newUser: boolean;
  };
  message: string;
  code: number;
}

export interface LoginRequest {
  username: string;
  password: string;
}