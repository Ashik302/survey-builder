export interface User {
  id: string;
  email: string;
  emailVerified: boolean;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface RegisterResponse {
  id: string;
  email: string;
  emailVerified: boolean;
}