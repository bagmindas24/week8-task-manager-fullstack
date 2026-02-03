import axios from "axios";
import type {
  AxiosInstance,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import type { Task } from "../types/task";

class ApiService {
  private axiosInstance: AxiosInstance;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: import.meta.env.VITE_API_URL + "/api",
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Attach JWT
    this.axiosInstance.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const token = localStorage.getItem("token");
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      }
    );
  }

  // ---------- AUTH METHODS ----------

  async login(email: string, password: string): Promise<{ token: string }> {
    const res = await this.axiosInstance.post("/auth/login", {
      email,
      password,
    });
    return res.data;
  }

  async register(
    email: string,
    password: string,
    name: string
  ): Promise<void> {
    await this.axiosInstance.post("/auth/register", {
      email,
      password,
      name,
    });
  }


  // ---------- TASK METHODS ----------

  async getTasks(): Promise<Task[]> {
    const res: AxiosResponse<Task[]> =
      await this.axiosInstance.get("/tasks");
    return res.data;
  }

  async getTask(id: number): Promise<Task> {
    const res: AxiosResponse<Task> =
      await this.axiosInstance.get(`/tasks/${id}`);
    return res.data;
  }

  async createTask(task: {
    title: string;
    description: string;
    priority: string;
    dueDate: string;
  }): Promise<Task> {
    const res: AxiosResponse<Task> =
      await this.axiosInstance.post("/tasks", task);
    return res.data;
  }

  async updateTask(
    id: number,
    task: {
      title: string;
      description: string;
      priority: string;
      dueDate: string;
    }
  ): Promise<Task> {
    const res: AxiosResponse<Task> =
      await this.axiosInstance.put(`/tasks/${id}`, task);
    return res.data;
  }

  async updateTaskStatus(id: number, status: string): Promise<Task> {
    const res: AxiosResponse<Task> =
      await this.axiosInstance.put(
        `/tasks/${id}/status?status=${status}`
      );
    return res.data;
  }

  async deleteTask(id: number): Promise<void> {
    await this.axiosInstance.delete(`/tasks/${id}`);
  }
}

export const apiService = new ApiService();
