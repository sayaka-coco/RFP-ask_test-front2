import axios from 'axios';
import Cookies from 'js-cookie';
import { LoginRequest, LoginResponse, User } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = Cookies.get('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  // Email/Password login
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>('/auth/login', credentials);
    return response.data;
  },

  // Google login
  googleLogin: async (credential: string): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>('/auth/google', {
      credential,
    });
    return response.data;
  },

  // Logout
  logout: async (): Promise<void> => {
    await api.post('/auth/logout');
  },

  // Get current user info
  getCurrentUser: async (): Promise<User> => {
    const response = await api.get<User>('/auth/me');
    return response.data;
  },
};

// Admin API
export const adminAPI = {
  // Create user with email/password
  createUserWithEmail: async (userData: {
    email: string;
    password: string;
    name: string;
    role: number;
    class_name?: string;
  }): Promise<User> => {
    const response = await api.post<User>('/admin/users/email', userData);
    return response.data;
  },

  // Create user for Google OAuth
  createUserWithGoogle: async (userData: {
    email: string;
    name: string;
    role: number;
    class_name?: string;
  }): Promise<User> => {
    const response = await api.post<User>('/admin/users/google', userData);
    return response.data;
  },

  // Get all users
  getAllUsers: async (): Promise<User[]> => {
    const response = await api.get<User[]>('/admin/users');
    return response.data;
  },

  // Get user by ID
  getUserById: async (userId: string): Promise<User> => {
    const response = await api.get<User>(`/admin/users/${userId}`);
    return response.data;
  },

  // Update user
  updateUser: async (userId: string, userData: {
    name?: string;
    role?: number;
    class_name?: string;
    is_active?: boolean;
  }): Promise<User> => {
    const response = await api.put<User>(`/admin/users/${userId}`, userData);
    return response.data;
  },

  // Delete user
  deleteUser: async (userId: string): Promise<{ message: string }> => {
    const response = await api.delete<{ message: string }>(`/admin/users/${userId}`);
    return response.data;
  },
};

export default api;
