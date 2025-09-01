import axios, { type AxiosInstance, type AxiosResponse } from "axios";
import type {
  User,
  Task,
  CreateTaskRequest,
  UpdateTaskRequest,
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  RregisterUser,
} from "@/types";

class ApiService {
  private api: AxiosInstance;

  constructor() {
    const baseURL =
      typeof window !== "undefined" && window.location.hostname === "localhost"
        ? "http://127.0.0.1:8000/api"
        : "https://api.example.com";

    this.api = axios.create({
      baseURL,
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Request interceptor to add auth token
    this.api.interceptors.request.use((config) => {
      const token = localStorage.getItem("auth_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Response interceptor for error handling
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem("auth_token");
          window.location.href = "/login";
        }
        return Promise.reject(error);
      }
    );
  }

  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response: AxiosResponse<AuthResponse> = await this.api.post(
      "/login/",
      credentials
    );
    return response.data;
  }

  async register(userData: RegisterRequest): Promise<User> {
    const response: AxiosResponse<User> = await this.api.post(
      "/users/",
      userData
    );
    return response.data;
  }

  async getCurrentUser(): Promise<User> {
    if (!localStorage.getItem("auth_token")) {
      throw new Error("No user ID found in local storage");
    }
    const response: AxiosResponse<User> = await this.api.get(
      `/users/${localStorage.getItem("auth_token")}/`
    );
    return response.data;
  }

  async getTasks(): Promise<Task[]> {
    const response: AxiosResponse<Task[]> = await this.api.get("/tasks/");
    return response.data;
  }

  async createTask(taskData: CreateTaskRequest): Promise<Task> {
    const response: AxiosResponse<Task> = await this.api.post(
      "/tasks/",
      taskData
    );
    return response.data;
  }

  async updateTask(id: number, taskData: UpdateTaskRequest): Promise<Task> {
    const response: AxiosResponse<Task> = await this.api.patch(
      `/tasks/${id}/`,
      taskData
    );
    return response.data;
  }

  async deleteTask(id: number): Promise<void> {
    await this.api.delete(`/tasks/${id}/`);
  }
}

export const apiService = new ApiService();
