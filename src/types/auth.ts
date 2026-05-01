import { User } from './index';

export interface AuthSession {
  token: string;
  user: User;
  expiresAt: string;
}

export interface LoginResponse extends AuthSession {}

export interface ProfileUpdateData {
  name?: string;
  avatar?: string;
  bio?: string;
}
