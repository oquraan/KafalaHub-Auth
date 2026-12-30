

import { UserRole } from '../auth';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  expiresAt: string;
  role: UserRole;
  refreshToken: string;
}

