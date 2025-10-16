import { API_BASE_URL } from '../constants';
import { 
  LoginCredentials, 
  User, 
  Task, 
  CreateTaskData, 
  UpdateTaskData,
  ApiResponse,
  PaginatedResponse 
} from '../types';

class ApiService {
  private baseURL: string;
  private token: string | null = null;

  constructor() {
    this.baseURL = API_BASE_URL;
  }

  setToken(token: string | null) {
    this.token = token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Authentication
  async login(credentials: LoginCredentials): Promise<ApiResponse<{ token: string; user: User }>> {
    // Mock authentication - in a real app, this would call the backend
    if (credentials.email === 'admin@taskboard.com' && credentials.password === 'password123') {
      const mockResponse = {
        data: {
          token: 'mock-jwt-token-12345',
          user: {
            id: 1,
            email: 'admin@taskboard.com',
            name: 'Admin User'
          }
        }
      };
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      return mockResponse;
    } else {
      throw new Error('Invalid credentials');
    }
  }

  // Tasks
  async getTasks(page: number = 1, limit: number = 5): Promise<PaginatedResponse<Task>> {
    try {
      // Use _start and _end for proper pagination
      const start = (page - 1) * limit;
      const end = start + limit;
      
      // Get paginated data using _start and _end
      const response = await this.request<Task[]>(`/tasks?_start=${start}&_end=${end}&_sort=createdAt&_order=desc`);
      
      // Ensure response is an array
      const tasks = Array.isArray(response) ? response : [];
      
      // If we got fewer items than requested, we've reached the end
      const hasMore = tasks.length === limit;
      
      // For total count, we'll estimate based on current page and response length
      const estimatedTotal = hasMore ? (page * limit) + 1 : ((page - 1) * limit) + tasks.length;
      
      return {
        data: tasks,
        page,
        limit,
        total: estimatedTotal,
        hasMore,
      };
    } catch (error) {
      console.error('Error in getTasks:', error);
      // Return empty response on error
      return {
        data: [],
        page,
        limit,
        total: 0,
        hasMore: false,
      };
    }
  }

  async getTask(id: number): Promise<Task> {
    return this.request(`/tasks/${id}`);
  }

  async createTask(taskData: CreateTaskData): Promise<Task> {
    // Validate required fields
    if (!taskData.title || taskData.title.trim().length === 0) {
      throw new Error('Task title is required');
    }

    const newTask = {
      title: taskData.title.trim(),
      description: taskData.description?.trim() || '',
      priority: taskData.priority || 'medium',
      status: 'pending' as const,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      userId: 1, // Mock user ID
    };

    return this.request('/tasks', {
      method: 'POST',
      body: JSON.stringify(newTask),
    });
  }

  async updateTask(id: number, taskData: UpdateTaskData): Promise<Task> {
    // Validate required fields if provided
    if (taskData.title !== undefined && (!taskData.title || taskData.title.trim().length === 0)) {
      throw new Error('Task title cannot be empty');
    }

    // First get the existing task to preserve all fields
    const existingTask = await this.getTask(id);
    
    const updatedTask = {
      ...existingTask,
      ...taskData,
      // Ensure title and description are trimmed if provided
      ...(taskData.title && { title: taskData.title.trim() }),
      ...(taskData.description !== undefined && { description: taskData.description.trim() }),
      updatedAt: new Date().toISOString(),
    };

    return this.request(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updatedTask),
    });
  }

  async deleteTask(id: number): Promise<void> {
    await this.request(`/tasks/${id}`, {
      method: 'DELETE',
    });
  }
}

export const apiService = new ApiService();
