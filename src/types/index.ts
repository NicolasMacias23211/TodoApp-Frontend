export interface User {
  id: number;
  email: string;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
  user: number;
  status?: string;
}

export interface CreateTaskRequest {
  title: string;
  description: string;
  status?: string;
  user: string | number | null;
}

export interface UpdateTaskRequest {
  user: number | null | string;
  title?: string;
  description?: string;
  completed?: boolean;
  status?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  success: boolean;
  error?: string;
}

export interface RregisterUser {
  id: number;
  email: string;
  password?: string;
}
